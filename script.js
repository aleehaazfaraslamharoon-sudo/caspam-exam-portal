/* ==========================================================
   DISCIPLINES → CHAPTERS → ITEMS
   Each chapter: 5 MCQs, 5 minutes.
   Full subject = all chapters combined (10 MCQs, 10 minutes).
   answer = index of the correct option (0 = first)
   ========================================================== */

const SUBJECTS = [
  {
    id: "math",
    name: "Mathematics",
    short: "Math",
    symbol: "Σ",
    description: "Algebra, calculus and mathematical reasoning for BS programmes.",
    chapters: [
      {
        id: "algebra", name: "Algebra", minutes: 5,
        questions: [
          { question: "Simplify: 3x + 2x − x", options: ["4x", "5x", "6x", "3x²"], answer: 0 },
          { question: "Solve for x: x / 3 = 7", options: ["10", "21", "4", "7/3"], answer: 1 },
          { question: "Factorise: x² + 5x + 6", options: ["(x + 1)(x + 6)", "(x + 2)(x + 3)", "(x − 2)(x − 3)", "(x + 5)(x + 1)"], answer: 1 },
          { question: "If f(x) = 2x + 1, then f(3) = ?", options: ["5", "6", "7", "9"], answer: 2 },
          { question: "The roots of x² − 5x + 6 = 0 are?", options: ["1 and 6", "2 and 3", "−2 and −3", "3 and 4"], answer: 1 }
        ]
      },
      {
        id: "calculus", name: "Calculus", minutes: 5,
        questions: [
          { question: "d/dx (x³) = ?", options: ["x²", "3x²", "3x³", "x³ / 3"], answer: 1 },
          { question: "∫ 2x dx = ?", options: ["2x² + C", "x² + C", "x + C", "2 + C"], answer: 1 },
          { question: "d/dx (sin x) = ?", options: ["−cos x", "sin x", "cos x", "tan x"], answer: 2 },
          { question: "lim (x → 0) sin x / x = ?", options: ["0", "1", "∞", "π"], answer: 1 },
          { question: "d/dx (eˣ) = ?", options: ["x·eˣ⁻¹", "eˣ", "ln x", "eˣ²"], answer: 1 }
        ]
      }
    ]
  },
  {
    id: "physics",
    name: "Physics",
    short: "Phy",
    symbol: "⚛",
    description: "Mechanics, electricity and magnetism, and the laws of nature.",
    chapters: [
      {
        id: "mechanics", name: "Mechanics", minutes: 5,
        questions: [
          { question: "Newton's first law is about?", options: ["Acceleration", "Inertia", "Momentum", "Gravitation"], answer: 1 },
          { question: "Velocity after 3 s, starting from rest with a = 2 m/s², is?", options: ["3 m/s", "6 m/s", "9 m/s", "12 m/s"], answer: 1 },
          { question: "Work is measured in?", options: ["Newton", "Watt", "Joule", "Pascal"], answer: 2 },
          { question: "Momentum (p) is given by?", options: ["m / v", "m v", "m + v", "m² v"], answer: 1 },
          { question: "Gravitational potential energy is?", options: ["½ m v²", "m g h", "m v", "F / m"], answer: 1 }
        ]
      },
      {
        id: "electricity", name: "Electricity & Magnetism", minutes: 5,
        questions: [
          { question: "The SI unit of electric charge is?", options: ["Ampere", "Coulomb", "Volt", "Farad"], answer: 1 },
          { question: "A resistor of 10 Ω carries 2 A. The voltage across it is?", options: ["5 V", "12 V", "20 V", "0.2 V"], answer: 2 },
          { question: "Electrical power is given by P = VI. Its SI unit is?", options: ["Joule", "Watt", "Ohm", "Henry"], answer: 1 },
          { question: "Which component stores electric charge?", options: ["Resistor", "Inductor", "Capacitor", "Transformer"], answer: 2 },
          { question: "The direction of the magnetic field around a current-carrying wire is found by?", options: ["Right-hand thumb rule", "Left-hand rule", "Lenz's rule", "Ohm's rule"], answer: 0 }
        ]
      }
    ]
  },
  {
    id: "chemistry",
    name: "Chemistry",
    short: "Chem",
    symbol: "⚗",
    description: "Atomic structure, bonding and the principles of chemical reactions.",
    chapters: [
      {
        id: "atomic", name: "Atomic Structure", minutes: 5,
        questions: [
          { question: "The atomic number of an element equals its number of?", options: ["Neutrons", "Protons", "Electrons plus neutrons", "Nucleons"], answer: 1 },
          { question: "The maximum number of electrons in the K shell is?", options: ["2", "8", "18", "32"], answer: 0 },
          { question: "Isotopes of an element differ in their number of?", options: ["Protons", "Electrons", "Neutrons", "Atomic number"], answer: 2 },
          { question: "The chemical symbol of sodium is?", options: ["So", "Sd", "Na", "Ns"], answer: 2 },
          { question: "Mass number is the sum of?", options: ["Protons and neutrons", "Protons and electrons", "Electrons and neutrons", "Neutrons minus protons"], answer: 0 }
        ]
      },
      {
        id: "bonding", name: "Chemical Bonding", minutes: 5,
        questions: [
          { question: "The bond in sodium chloride (NaCl) is?", options: ["Covalent", "Ionic", "Metallic", "Hydrogen"], answer: 1 },
          { question: "The bond in an H₂ molecule is?", options: ["Ionic", "Covalent", "Metallic", "Van der Waals"], answer: 1 },
          { question: "Which element has a complete outer shell?", options: ["Sodium", "Chlorine", "Neon", "Magnesium"], answer: 2 },
          { question: "The shape of a water (H₂O) molecule is?", options: ["Linear", "Bent", "Tetrahedral", "Trigonal planar"], answer: 1 },
          { question: "Metallic bonding involves?", options: ["Shared pairs of electrons", "Transferred electrons", "Delocalised electrons", "Protons"], answer: 2 }
        ]
      }
    ]
  },
  {
    id: "biology",
    name: "Biology",
    short: "Bio",
    symbol: "◉",
    description: "Cell biology, human physiology, plant science and genetics.",
    chapters: [
      {
        id: "cell", name: "Cell Biology", minutes: 5,
        questions: [
          { question: "The cell wall of plant cells is made of?", options: ["Chitin", "Cellulose", "Keratin", "Collagen"], answer: 1 },
          { question: "Protein synthesis takes place in the?", options: ["Lysosome", "Ribosome", "Vacuole", "Peroxisome"], answer: 1 },
          { question: "Prokaryotic cells lack a?", options: ["Ribosome", "Cell membrane", "Membrane-bound nucleus", "Cytoplasm"], answer: 2 },
          { question: "Mitosis produces?", options: ["Four cells", "Two identical cells", "Two gametes", "One large cell"], answer: 1 },
          { question: "The selectively permeable boundary of a cell is the?", options: ["Cell wall", "Cell membrane", "Nucleus", "Cytoplasm"], answer: 1 }
        ]
      },
      {
        id: "physiology", name: "Human Physiology", minutes: 5,
        questions: [
          { question: "The largest organ of the human body is the?", options: ["Liver", "Brain", "Skin", "Intestine"], answer: 2 },
          { question: "Haemoglobin contains which metal?", options: ["Copper", "Iron", "Zinc", "Magnesium"], answer: 1 },
          { question: "Insulin is produced by the?", options: ["Liver", "Pancreas", "Kidney", "Thyroid"], answer: 1 },
          { question: "Normal human body temperature is about?", options: ["35 °C", "37 °C", "40 °C", "42 °C"], answer: 1 },
          { question: "Blood vessels that carry blood away from the heart are?", options: ["Veins", "Capillaries", "Arteries", "Lymphatics"], answer: 2 }
        ]
      }
    ]
  },
  {
    id: "cs",
    name: "Computer Science",
    short: "CS",
    symbol: "⌘",
    description: "Programming foundations, digital logic and computer networks.",
    chapters: [
      {
        id: "programming", name: "Programming Basics", minutes: 5,
        questions: [
          { question: "Which loop checks its condition before each iteration?", options: ["do-while", "for", "while", "switch"], answer: 2 },
          { question: "Which data type stores whole numbers in C?", options: ["float", "char", "int", "string"], answer: 2 },
          { question: "Which symbol starts a single-line comment in Python?", options: ["//", "#", "<!--", "/*"], answer: 1 },
          { question: "Array indexing in most languages starts from?", options: ["1", "0", "−1", "2"], answer: 1 },
          { question: "Which keyword defines a function in Python?", options: ["func", "def", "function", "fun"], answer: 1 }
        ]
      },
      {
        id: "logic-networks", name: "Digital Logic & Networks", minutes: 5,
        questions: [
          { question: "The binary representation of decimal 10 is?", options: ["1000", "1010", "1100", "1001"], answer: 1 },
          { question: "Which gate outputs 1 only when all inputs are 1?", options: ["OR", "NOT", "AND", "XOR"], answer: 2 },
          { question: "The OSI reference model has how many layers?", options: ["4", "5", "7", "9"], answer: 2 },
          { question: "IP stands for?", options: ["Internet Process", "Internet Protocol", "Interface Program", "Internal Port"], answer: 1 },
          { question: "Which device connects different networks together?", options: ["Hub", "Router", "Repeater", "Keyboard"], answer: 1 }
        ]
      }
    ]
  },
  {
    id: "stats",
    name: "Statistics",
    short: "Stat",
    symbol: "σ",
    description: "Descriptive statistics, probability and inference fundamentals.",
    chapters: [
      {
        id: "descriptive", name: "Descriptive Statistics", minutes: 5,
        questions: [
          { question: "The mean of 2, 4, 6 and 8 is?", options: ["4", "5", "6", "7"], answer: 1 },
          { question: "The middle value of an ordered data set is the?", options: ["Mean", "Median", "Mode", "Range"], answer: 1 },
          { question: "The most frequently occurring value is the?", options: ["Mean", "Median", "Mode", "Variance"], answer: 2 },
          { question: "The range of 3, 9, 4 and 12 is?", options: ["6", "8", "9", "12"], answer: 2 },
          { question: "The square root of the variance gives the?", options: ["Mean", "Median", "Standard deviation", "Range"], answer: 2 }
        ]
      },
      {
        id: "probability", name: "Probability", minutes: 5,
        questions: [
          { question: "The probability of heads on a fair coin is?", options: ["1/4", "1/2", "1", "0"], answer: 1 },
          { question: "The probability of an impossible event is?", options: ["0", "1", "0.5", "−1"], answer: 0 },
          { question: "The probability of rolling a 6 on a fair die is?", options: ["1/3", "1/6", "1/2", "1/4"], answer: 1 },
          { question: "The sum of all probabilities in a sample space is?", options: ["0", "1", "2", "Depends on the event"], answer: 1 },
          { question: "For independent events A and B, P(A and B) equals?", options: ["P(A) + P(B)", "P(A) × P(B)", "P(A) − P(B)", "P(A) ÷ P(B)"], answer: 1 }
        ]
      }
    ]
  },
  {
    id: "english",
    name: "English",
    short: "Eng",
    symbol: "Aa",
    description: "Grammar, vocabulary and the mechanics of academic English.",
    chapters: [
      {
        id: "grammar", name: "Grammar", minutes: 5,
        questions: [
          { question: "They ___ playing cricket now.", options: ["is", "are", "am", "be"], answer: 1 },
          { question: "Neither of the boys ___ present.", options: ["were", "was", "are", "have"], answer: 1 },
          { question: "I have ___ my homework.", options: ["do", "did", "done", "doing"], answer: 2 },
          { question: "Identify the adverb in: 'She speaks softly.'", options: ["She", "speaks", "softly", "beautiful"], answer: 2 },
          { question: "Choose the passive voice of: 'The man wrote the letter.'", options: ["The letter was written by the man.", "The letter is writing by the man.", "The letter wrote by the man.", "The man was written the letter."], answer: 0 }
        ]
      },
      {
        id: "vocabulary", name: "Vocabulary", minutes: 5,
        questions: [
          { question: "Synonym of 'Abundant' is?", options: ["Scarce", "Plentiful", "Rare", "Empty"], answer: 1 },
          { question: "Antonym of 'Transparent' is?", options: ["Clear", "Opaque", "Bright", "Thin"], answer: 1 },
          { question: "'Meticulous' means?", options: ["Careless", "Very careful", "Lazy", "Noisy"], answer: 1 },
          { question: "'Ephemeral' means?", options: ["Eternal", "Lasting a very short time", "Heavy", "Ancient"], answer: 1 },
          { question: "Choose the correct spelling.", options: ["Accomodate", "Acommodate", "Accommodate", "Accomodeate"], answer: 2 }
        ]
      }
    ]
  },
  {
    id: "gk",
    name: "General Knowledge",
    short: "GK",
    symbol: "◎",
    description: "Pakistan affairs, world geography and general science awareness.",
    chapters: [
      {
        id: "pakistan", name: "Pakistan Affairs", minutes: 5,
        questions: [
          { question: "Pakistan became independent on?", options: ["14 August 1947", "15 August 1947", "23 March 1940", "25 December 1947"], answer: 0 },
          { question: "The national flower of Pakistan is the?", options: ["Rose", "Jasmine (Yasmin)", "Lotus", "Tulip"], answer: 1 },
          { question: "The national language of Pakistan is?", options: ["Punjabi", "Urdu", "Pashto", "Sindhi"], answer: 1 },
          { question: "The highest peak in Pakistan is?", options: ["Nanga Parbat", "K2", "Rakaposhi", "Tirich Mir"], answer: 1 },
          { question: "The national poet of Pakistan is?", options: ["Mirza Ghalib", "Allama Muhammad Iqbal", "Faiz Ahmed Faiz", "Mir Taqi Mir"], answer: 1 }
        ]
      },
      {
        id: "world", name: "World Knowledge", minutes: 5,
        questions: [
          { question: "The largest hot desert in the world is the?", options: ["Gobi", "Sahara", "Kalahari", "Thar"], answer: 1 },
          { question: "The gas that makes up most of Earth's atmosphere is?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Argon"], answer: 1 },
          { question: "Penicillin was discovered by?", options: ["Louis Pasteur", "Alexander Fleming", "Edward Jenner", "Robert Koch"], answer: 1 },
          { question: "The hardest natural substance is?", options: ["Gold", "Iron", "Diamond", "Quartz"], answer: 2 },
          { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Mercury", "Jupiter"], answer: 1 }
        ]
      }
    ]
  },
  {
    id: "advmath",
    name: "Advanced Mathematics",
    short: "AdvM",
    symbol: "∫",
    description: "Real analysis, linear algebra, graph theory and differential equations at postgraduate level.",
    chapters: [
      {
        id: "real-analysis", name: "Real Analysis", minutes: 5,
        questions: [
          { question: "A bounded monotone increasing sequence of real numbers is?", options: ["Divergent to infinity", "Convergent", "Oscillating", "Always constant"], answer: 1 },
          { question: "The limit of (1 + 1/n)ⁿ as n → ∞ is?", options: ["1", "e", "0", "∞"], answer: 1 },
          { question: "Which of these sets is countable?", options: ["The real numbers R", "The interval [0, 1]", "The rational numbers Q", "The irrational numbers"], answer: 2 },
          { question: "The sequence 1/n converges to?", options: ["1", "0", "∞", "It does not converge"], answer: 1 },
          { question: "A continuous function on a closed bounded interval [a, b] always attains?", options: ["Only a maximum", "Neither a maximum nor a minimum", "Both a maximum and a minimum", "Only a minimum"], answer: 2 }
        ]
      },
      {
        id: "linear-algebra", name: "Linear Algebra", minutes: 5,
        questions: [
          { question: "The determinant of the 2 × 2 identity matrix is?", options: ["0", "1", "2", "−1"], answer: 1 },
          { question: "The dimension of R³ as a vector space over R is?", options: ["2", "3", "4", "1"], answer: 1 },
          { question: "The rank of the 3 × 3 zero matrix is?", options: ["0", "1", "3", "Undefined"], answer: 0 },
          { question: "If a square matrix A is invertible, then?", options: ["det(A) = 0", "det(A) ≠ 0", "det(A) = 1 always", "det(A) is undefined"], answer: 1 },
          { question: "The eigenvalues of the diagonal matrix diag(2, 3) are?", options: ["2 and 3", "0 and 1", "1 and 6", "−2 and −3"], answer: 0 }
        ]
      },
      {
        id: "graph-theory", name: "Graph Theory", minutes: 5,
        questions: [
          { question: "The sum of all vertex degrees in a graph equals?", options: ["The number of vertices", "Twice the number of edges", "The number of edges", "The square of the number of vertices"], answer: 1 },
          { question: "The number of edges in the complete graph K₄ is?", options: ["4", "6", "8", "12"], answer: 1 },
          { question: "A tree on n vertices has how many edges?", options: ["n", "n − 1", "n + 1", "n(n − 1) / 2"], answer: 1 },
          { question: "The chromatic number of a bipartite graph with at least one edge is?", options: ["1", "2", "3", "4"], answer: 1 },
          { question: "A connected graph is Eulerian if and only if?", options: ["All vertices have odd degree", "All vertices have even degree", "It has exactly one vertex", "It is a tree"], answer: 1 }
        ]
      },
      {
        id: "differential-equations", name: "Differential Equations", minutes: 5,
        questions: [
          { question: "The general solution of y′ = y is?", options: ["y = x²", "y = Ceˣ", "y = sin x", "y = 1/x"], answer: 1 },
          { question: "The order of the equation y″ + 3y′ + 2y = 0 is?", options: ["1", "2", "3", "0"], answer: 1 },
          { question: "For the linear equation y′ + P(x)y = Q(x), the integrating factor is?", options: ["e^(∫P(x) dx)", "e^(−∫P(x) dx)", "e^(∫Q(x) dx)", "P(x)"], answer: 0 },
          { question: "The characteristic equation of y″ − 5y′ + 6y = 0 is?", options: ["r² + 5r + 6 = 0", "r² − 5r + 6 = 0", "r² − 6r + 5 = 0", "r − 5 = 0"], answer: 1 },
          { question: "Which of the following is a first-order linear differential equation?", options: ["y″ + y = 0", "y′ + 2y = x", "y′y = x", "y″ = y²"], answer: 1 }
        ]
      }
    ]
  },
];

const PASS_PERCENT = 50;

/* ==========================================================
   STATE
   ========================================================== */

const state = {
  studentName: "",
  history: [],   // { key, subjectId, subjectName, chapterName, score, total, percent, timeUsed, date }
  current: null, // { subjectId, subjectName, chapterId, chapterName, questions, minutes, key }
  index: 0,
  answers: [],
  timeLeft: 0,
  timeTotal: 0,
  timerId: null
};

const $ = id => document.getElementById(id);

const views = {
  dashboard: $("view-dashboard"),
  exam: $("view-exam"),
  result: $("view-result")
};

/* ==========================================================
   THEME (light / dark)
   ========================================================== */

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const isDark = theme === "dark";
  $("theme-label").textContent = isDark ? "Light" : "Dark";
  $("theme-icon").textContent = isDark ? "○" : "●";
  try { localStorage.setItem("caspam-theme", theme); } catch (e) { /* storage unavailable */ }
  if (views.dashboard.classList.contains("active")) renderChart();
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
}

function loadTheme() {
  let saved = null;
  try { saved = localStorage.getItem("caspam-theme"); } catch (e) { /* ignore */ }
  applyTheme(saved === "dark" ? "dark" : "light");
}

/* ==========================================================
   HELPERS
   ========================================================== */

function showView(name) {
  Object.values(views).forEach(v => v.classList.remove("active"));
  views[name].classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setCrumb(text) {
  $("crumb").textContent = text;
}

function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function gradeFor(percent) {
  if (percent >= 90) return "A+";
  if (percent >= 80) return "A";
  if (percent >= 70) return "B";
  if (percent >= 60) return "C";
  if (percent >= 50) return "D";
  return "F";
}

function allQuestionsOf(sub) {
  return sub.chapters.flatMap(c => c.questions);
}

function totalMinutesOf(sub) {
  return sub.chapters.reduce((sum, c) => sum + c.minutes, 0);
}

function bestForKey(key) {
  const runs = state.history.filter(h => h.key === key);
  return runs.length ? Math.max(...runs.map(r => r.percent)) : null;
}

function bestForSubject(subjectId) {
  const runs = state.history.filter(h => h.subjectId === subjectId);
  return runs.length ? Math.max(...runs.map(r => r.percent)) : null;
}

/* ==========================================================
   DASHBOARD
   ========================================================== */

const SUBJECT_META = {
  math:     { category: "Mathematics", level: "Hard" },
  physics:  { category: "Science",     level: "Medium" },
  chemistry:{ category: "Science",     level: "Medium" },
  biology:  { category: "Science",     level: "Easy" },
  cs:       { category: "Computing",   level: "Medium" },
  stats:    { category: "Mathematics", level: "Hard" },
  english:  { category: "Languages",   level: "Easy" },
  gk:       { category: "General",     level: "Easy" },
  advmath:  { category: "Advanced Mathematics", level: "Hard" }
};

const FIELDS = [
  { name: "Mathematics", symbol: "Σ", subjects: ["Pure Mathematics", "Applied Mathematics", "Real Analysis", "Topology", "Abstract Algebra", "Linear Algebra", "Differential Equations"] },
  { name: "Physics", symbol: "⚛", subjects: ["Classical Mechanics", "Electromagnetism", "Thermodynamics", "Quantum Mechanics", "Optics", "Nuclear Physics", "Astrophysics"] },
  { name: "Chemistry", symbol: "⚗", subjects: ["Atomic Structure", "Chemical Bonding", "Organic Chemistry", "Physical Chemistry", "Inorganic Chemistry", "Analytical Chemistry", "Biochemistry"] },
  { name: "Biology", symbol: "◉", subjects: ["Cell Biology", "Genetics", "Human Physiology", "Plant Biology", "Ecology", "Microbiology", "Evolution"] },
  { name: "Computer Science", symbol: "⌘", subjects: ["Programming Basics", "Data Structures", "Algorithms", "Operating Systems", "Computer Networks", "Databases", "Artificial Intelligence"] },
  { name: "Statistics", symbol: "σ", subjects: ["Descriptive Statistics", "Probability", "Inferential Statistics", "Regression Analysis", "Time Series", "Bayesian Statistics", "Experimental Design"] },
  { name: "English", symbol: "Aa", subjects: ["Grammar", "Vocabulary", "Reading Comprehension", "Essay Writing", "Literature", "Phonetics", "Academic Writing"] },
  { name: "General Knowledge", symbol: "◎", subjects: ["Pakistan Affairs", "World Geography", "World History", "Science Awareness", "Current Affairs", "Islamic Studies", "Culture and Arts"] }
];

const TOTAL_SUBJECTS = FIELDS.reduce((sum, f) => sum + f.subjects.length, 0);
const TEACHER_SETS = {};   // subject name -> questions written from a teacher's syllabus
const AI_CACHE = {};       // subject name -> questions generated by Claude

function findBankChapter(name) {
  for (const sub of SUBJECTS) {
    for (const ch of sub.chapters) {
      if (ch.name === name) return { sub, ch };
    }
  }
  return null;
}

function registerSubject(name, questions) {
  const id = "x-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const existing = SUBJECTS.find(s => s.id === id);
  if (existing) {
    existing.chapters[0].questions = questions;
  } else {
    SUBJECTS.push({ id, name, short: name.slice(0, 6), symbol: "", description: "",
      chapters: [{ id: "set", name, minutes: 10, questions }] });
  }
  return id;
}

async function askClaude(prompt) {
  const api = window.claude && window.claude.use ? await window.claude.use("sample") : null;
  if (!api) throw new Error("AI feature is not available for this viewer.");
  const res = await api(prompt);
  return parseQuestions(res.text);
}

function parseQuestions(text) {
  const clean = String(text).replace(/```json|```/g, "");
  const start = clean.indexOf("["), end = clean.lastIndexOf("]");
  if (start < 0 || end < 0) throw new Error("The response was not in the expected format.");
  const arr = JSON.parse(clean.slice(start, end + 1));
  const qs = arr
    .filter(q => q && typeof q.question === "string" && Array.isArray(q.options) &&
      q.options.length === 4 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3)
    .map(q => ({ question: q.question, options: q.options.map(String), answer: q.answer }));
  if (!qs.length) throw new Error("No valid questions were produced.");
  return qs;
}

function buildPrompt(field, subject, syllabus) {
  const basis = syllabus
    ? "Base every question strictly on this syllabus:\n" + syllabus.slice(0, 8000)
    : "Follow the standard university syllabus for this subject.";
  return `You are an expert examiner. Write exactly 10 multiple-choice questions for the subject "${subject}" in the field "${field}" at undergraduate or postgraduate level. ${basis}
Each question must have exactly 4 options and one correct answer. Return ONLY a JSON array, with no markdown and no commentary, in this form: [{"question":"...","options":["A","B","C","D"],"answer":0}] where answer is the index (0 to 3) of the correct option.`;
}

async function startSubject(field, subject, btn) {
  if (!state.studentName) {
    $("student-name").focus();
    $("name-status").textContent = "A candidate name is required before you begin.";
    return;
  }
  if (TEACHER_SETS[subject]) {
    startExam(registerSubject(subject, TEACHER_SETS[subject]), "set");
    return;
  }
  const bank = findBankChapter(subject);
  if (bank) {
    startExam(bank.sub.id, bank.ch.id);
    return;
  }
  if (AI_CACHE[subject]) {
    startExam(registerSubject(subject, AI_CACHE[subject]), "set");
    return;
  }
  btn.disabled = true;
  btn.textContent = "Generating…";
  try {
    const qs = await askClaude(buildPrompt(field, subject, ""));
    AI_CACHE[subject] = qs;
    startExam(registerSubject(subject, qs), "set");
  } catch (e) {
    alert("MCQs generate nahi ho sakay: " + e.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "Start →";
  }
}

function renderDashboard() {
  setCrumb("Dashboard");

  const completed = state.history.length;
  const average = completed
    ? Math.round(state.history.reduce((sum, h) => sum + h.percent, 0) / completed)
    : null;

  $("stat-subjects").textContent = TOTAL_SUBJECTS;
  $("stat-completed").textContent = completed;
  $("stat-average").textContent = average === null ? "—" : `${average}%`;
  $("today-chip").textContent = new Date().toLocaleDateString("en-GB", {
    weekday: "short", day: "2-digit", month: "short", year: "numeric"
  });

  const grid = $("subject-grid");
  grid.innerHTML = "";

  FIELDS.forEach((f, fi) => {
    const card = document.createElement("article");
    card.className = "field-card";

    const head = document.createElement("div");
    head.className = "field-head";
    const num = document.createElement("span");
    num.className = "field-num";
    num.textContent = String(fi + 1).padStart(2, "0");
    const title = document.createElement("h3");
    title.textContent = f.name;
    head.append(num, title);

    const list = document.createElement("ul");
    list.className = "subj-list";
    f.subjects.forEach(name => {
      const li = document.createElement("li");
      const text = document.createElement("div");
      text.className = "subj-text";
      const label = document.createElement("span");
      label.textContent = name;
      const tag = document.createElement("small");
      tag.textContent = TEACHER_SETS[name] ? "Teacher set"
        : (findBankChapter(name) ? "Question bank" : "AI generated · 10 MCQs");
      text.append(label, tag);
      const btn = document.createElement("button");
      btn.className = "chip-btn";
      btn.textContent = "Start →";
      btn.addEventListener("click", () => startSubject(f.name, name, btn));
      li.append(text, btn);
      list.appendChild(li);
    });

    card.append(head, list);
    grid.appendChild(card);
  });

  renderHistory();
  renderChart();
  updateAvatar();
}

function renderChart() {
  const box = $("chart");
  if (!box) return;

  const attempted = new Set(state.history.map(h => h.subjectName)).size;
  const pct = Math.round((attempted / TOTAL_SUBJECTS) * 100);
  const r = 54;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct / 100);

  box.innerHTML = `
    <div class="progress-body">
      <div class="donut">
        <svg viewBox="0 0 140 140" role="img" aria-label="${pct} percent of subjects attempted">
          <circle class="ring-bg" cx="70" cy="70" r="${r}" />
          <circle class="ring-fg" cx="70" cy="70" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${offset}" transform="rotate(-90 70 70)" />
        </svg>
        <div class="donut-label"><strong>${pct}%</strong><small>completed</small></div>
      </div>
      <div class="legend-rows">
        <div><i class="dot dot-a"></i>Subjects attempted<b>${attempted}</b></div>
        <div><i class="dot dot-b"></i>Available<b>${TOTAL_SUBJECTS - attempted}</b></div>
      </div>
    </div>`;
}

function renderHistory() {
  const box = $("history");
  box.innerHTML = "";

  if (!state.history.length) {
    const e = document.createElement("p");
    e.className = "empty";
    e.textContent = "No assessments recorded yet. Choose a chapter or full subject above to begin.";
    box.appendChild(e);
    return;
  }

  state.history.slice().reverse().slice(0, 8).forEach(h => {
    const row = document.createElement("div");
    row.className = "history-row";

    const left = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = `${h.subjectName} · ${h.chapterName}`;
    const date = document.createElement("small");
    date.textContent = `${h.date} · ${h.score} of ${h.total} correct · ${h.timeUsed} elapsed`;
    left.append(name, date);

    const pill = document.createElement("span");
    pill.className = `pill${h.percent >= PASS_PERCENT ? " solid" : ""}`;
    pill.textContent = `${h.percent}%  ·  ${gradeFor(h.percent)}`;

    row.append(left, pill);
    box.appendChild(row);
  });
}

function updateAvatar() {
  const letter = state.studentName ? state.studentName.charAt(0).toUpperCase() : "S";
  $("avatar").textContent = letter;
  $("greet-name").textContent = state.studentName || "Candidate";
}

/* ==========================================================
   EXAM
   ========================================================== */

function startExam(subjectId, chapterId) {
  if (!state.studentName) {
    const input = $("student-name");
    input.focus();
    input.placeholder = "Please enter your name first";
    $("name-status").textContent = "A candidate name is required before you begin.";
    input.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const sub = SUBJECTS.find(s => s.id === subjectId);
  let questions, minutes, chapterName, key;

  if (chapterId === "full") {
    questions = allQuestionsOf(sub);
    minutes = totalMinutesOf(sub);
    chapterName = "Full Subject";
    key = `${sub.id}|full`;
  } else {
    const ch = sub.chapters.find(c => c.id === chapterId);
    questions = ch.questions;
    minutes = ch.minutes;
    chapterName = ch.name;
    key = `${sub.id}|${ch.id}`;
  }

  state.current = {
    subjectId: sub.id,
    subjectName: sub.name,
    chapterId,
    chapterName,
    questions,
    minutes,
    key
  };
  state.index = 0;
  state.answers = new Array(questions.length).fill(null);
  state.timeTotal = minutes * 60;
  state.timeLeft = state.timeTotal;

  $("exam-subject-label").textContent = `${sub.name} · ${questions.length} items · ${minutes} min`;
  $("exam-title").textContent = chapterName;
  setCrumb(`${sub.name} / ${chapterName}`);

  buildNavigator();
  renderQuestion();
  showView("exam");
  startTimer();
}

function startTimer() {
  clearInterval(state.timerId);
  const timer = $("timer");
  timer.classList.remove("warning");
  timer.textContent = formatTime(state.timeLeft);

  state.timerId = setInterval(() => {
    state.timeLeft--;
    timer.textContent = formatTime(state.timeLeft);

    if (state.timeLeft <= 60) timer.classList.add("warning");

    if (state.timeLeft <= 0) {
      clearInterval(state.timerId);
      alert("Time has elapsed. Your assessment is being submitted automatically.");
      finishExam();
    }
  }, 1000);
}

function buildNavigator() {
  const grid = $("nav-grid");
  grid.innerHTML = "";
  state.current.questions.forEach((_, i) => {
    const b = document.createElement("button");
    b.className = "nav-btn";
    b.textContent = i + 1;
    b.setAttribute("aria-label", `Item ${i + 1}`);
    b.addEventListener("click", () => goTo(i));
    grid.appendChild(b);
  });
}

function refreshNavigator() {
  [...$("nav-grid").children].forEach((b, i) => {
    b.classList.toggle("answered", state.answers[i] !== null);
    b.classList.toggle("current", i === state.index);
  });
  const answered = state.answers.filter(a => a !== null).length;
  $("answered-count").textContent = `${answered} answered`;
  $("progress-fill").style.width = `${(answered / state.answers.length) * 100}%`;
}

function renderQuestion() {
  const questions = state.current.questions;
  const q = questions[state.index];
  const total = questions.length;
  const letters = ["A", "B", "C", "D"];

  $("q-count").textContent = `Item ${state.index + 1} of ${total}`;
  $("question-text").textContent = q.question;

  const box = $("options");
  box.innerHTML = "";
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    if (state.answers[state.index] === i) btn.classList.add("selected");

    const letter = document.createElement("span");
    letter.className = "letter";
    letter.textContent = letters[i];

    const text = document.createElement("span");
    text.textContent = opt;

    btn.append(letter, text);
    btn.addEventListener("click", () => selectOption(i));
    box.appendChild(btn);
  });

  $("prev-btn").disabled = state.index === 0;
  const isLast = state.index === total - 1;
  $("next-btn").classList.toggle("hidden", isLast);
  $("submit-btn").classList.toggle("hidden", !isLast);

  refreshNavigator();
}

function selectOption(i) {
  state.answers[state.index] = i;
  [...$("options").children].forEach((btn, idx) => {
    btn.classList.toggle("selected", idx === i);
  });
  refreshNavigator();
}

function goTo(i) {
  state.index = i;
  renderQuestion();
}

function confirmSubmit() {
  const unanswered = state.answers.filter(a => a === null).length;
  if (unanswered > 0) {
    const ok = confirm(`${unanswered} item(s) are unanswered. Submit the assessment anyway?`);
    if (!ok) return;
  }
  finishExam();
}

function finishExam() {
  clearInterval(state.timerId);

  const cur = state.current;
  const timeUsed = formatTime(Math.max(0, state.timeTotal - state.timeLeft));

  let score = 0;
  const review = $("review");
  review.innerHTML = "";

  cur.questions.forEach((q, i) => {
    const chosen = state.answers[i];
    const correct = chosen === q.answer;
    if (correct) score++;

    const item = document.createElement("div");
    item.className = `review-item ${correct ? "right" : "wrong"}`;

    const mark = document.createElement("span");
    mark.className = "mark";
    mark.textContent = correct ? "✓" : "✕";

    const title = document.createElement("strong");
    title.textContent = `${i + 1}. ${q.question}`;

    const detail = document.createElement("p");
    if (chosen === null) {
      detail.textContent = `Not answered. Correct response: ${q.options[q.answer]}`;
    } else if (correct) {
      detail.textContent = `Correct response: ${q.options[q.answer]}`;
    } else {
      detail.textContent = `Your response: ${q.options[chosen]}  ·  Correct response: ${q.options[q.answer]}`;
    }

    item.append(mark, title, detail);
    review.appendChild(item);
  });

  const total = cur.questions.length;
  const percent = Math.round((score / total) * 100);

  state.history.push({
    key: cur.key,
    subjectId: cur.subjectId,
    subjectName: cur.subjectName,
    chapterName: cur.chapterName,
    score,
    total,
    percent,
    timeUsed,
    date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
  });

  renderResult(score, total, percent, timeUsed, cur);
  showView("result");
  setCrumb(`${cur.subjectName} / Report`);
}

/* ==========================================================
   RESULT
   ========================================================== */

function renderResult(score, total, percent, timeUsed, cur) {
  const passed = percent >= PASS_PERCENT;

  $("result-subject").textContent = `${cur.subjectName} · ${cur.chapterName}`;
  $("result-name").textContent = `Candidate: ${state.studentName}`;
  $("score-value").textContent = score;
  $("score-total").textContent = `/ ${total}`;
  $("result-percent").textContent = `${percent}%`;
  $("result-grade").textContent = gradeFor(percent);
  $("result-time").textContent = timeUsed;
  $("result-outcome").textContent = passed ? "Pass" : "Not yet passed";

  $("result-message").textContent =
    percent >= 80 ? "Excellent command of the material. Maintain this standard and extend to more advanced problems." :
    passed ? `The threshold of ${PASS_PERCENT}% has been met. Review the incorrect items to consolidate understanding.` :
    `The score is below the ${PASS_PERCENT}% threshold. Revisit the core concepts of this chapter and attempt again.`;
}

/* ==========================================================
   EVENTS
   ========================================================== */

function saveName() {
  const value = $("student-name").value.trim();
  if (!value) {
    $("student-name").focus();
    return;
  }
  state.studentName = value;
  updateAvatar();
  $("name-status").textContent = `Candidate registered: ${value}`;
  $("save-name").textContent = "Saved";
  setTimeout(() => { $("save-name").textContent = "Save"; }, 1500);
}

$("theme-toggle").addEventListener("click", toggleTheme);
$("save-name").addEventListener("click", saveName);
$("student-name").addEventListener("keydown", e => { if (e.key === "Enter") saveName(); });

$("prev-btn").addEventListener("click", () => { if (state.index > 0) goTo(state.index - 1); });
$("next-btn").addEventListener("click", () => {
  if (state.index < state.current.questions.length - 1) goTo(state.index + 1);
});
$("submit-btn").addEventListener("click", confirmSubmit);

$("exit-btn").addEventListener("click", () => {
  if (confirm("Leave this assessment? The attempt will not be recorded.")) {
    clearInterval(state.timerId);
    renderDashboard();
    showView("dashboard");
  }
});

$("retry-btn").addEventListener("click", () => startExam(state.current.subjectId, state.current.chapterId));
$("home-btn").addEventListener("click", () => {
  renderDashboard();
  showView("dashboard");
});

/* Live clock */
function tickClock() {
  const now = new Date();
  $("clock-time").textContent = now.toLocaleTimeString("en-GB");
  $("clock-date").textContent = now.toLocaleDateString("en-GB", {
    weekday: "short", day: "2-digit", month: "short", year: "numeric"
  });
}
tickClock();
setInterval(tickClock, 1000);

/* Init */
loadTheme();
renderDashboard();

$("explore-btn").addEventListener("click", () => {
  $("subject-grid").scrollIntoView({ behavior: "smooth", block: "start" });
});

$("about-btn").addEventListener("click", () => {
  $("about").scrollIntoView({ behavior: "smooth", block: "start" });
});

/* ==========================================================
   TEACHER CONSOLE
   ========================================================== */

function fillSubjects() {
  const f = FIELDS.find(x => x.name === $("syl-field").value);
  const s = $("syl-subject");
  s.innerHTML = "";
  f.subjects.forEach(n => {
    const o = document.createElement("option");
    o.value = n;
    o.textContent = n;
    s.appendChild(o);
  });
}

function renderPreview(qs) {
  const box = $("teacher-preview");
  box.innerHTML = "";
  qs.forEach((q, i) => {
    const d = document.createElement("div");
    const b = document.createElement("b");
    b.textContent = `${i + 1}. `;
    const t = document.createElement("span");
    t.textContent = `${q.question}  →  ${q.options[q.answer]}`;
    d.append(b, t);
    box.appendChild(d);
  });
}

function setTeacherStatus(text) {
  $("teacher-status").textContent = text;
}

FIELDS.forEach(f => {
  const o = document.createElement("option");
  o.value = f.name;
  o.textContent = f.name;
  $("syl-field").appendChild(o);
});
fillSubjects();
$("syl-field").addEventListener("change", fillSubjects);

$("syl-file").addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  if (!/\.(txt|md)$/i.test(file.name)) {
    setTeacherStatus("Abhi .txt ya .md file support hoti hai. PDF ka text copy karke neeche paste karein.");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    $("syl-text").value = String(reader.result);
    setTeacherStatus(`Loaded: ${file.name}`);
  };
  reader.readAsText(file);
});

$("gen-teacher-btn").addEventListener("click", async () => {
  const btn = $("gen-teacher-btn");
  const field = $("syl-field").value;
  const subject = $("syl-subject").value;
  const syllabus = $("syl-text").value.trim();
  if (!syllabus) {
    setTeacherStatus("Pehle syllabus file upload ya paste karein.");
    return;
  }
  btn.disabled = true;
  setTeacherStatus("Syllabus se MCQs bana rahe hain…");
  try {
    const qs = await askClaude(buildPrompt(field, subject, syllabus));
    TEACHER_SETS[subject] = qs;
    renderPreview(qs);
    setTeacherStatus(`Saved ${qs.length} MCQs for ${subject}. Students ye subject dashboard se start kar sakte hain.`);
    renderDashboard();
  } catch (e) {
    setTeacherStatus("Error: " + e.message);
  } finally {
    btn.disabled = false;
  }
});
