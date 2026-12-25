(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // Custom Crisp SVG Art (offline-safe, high-DPI, Mew & Mewtwo featured)
  // ---------------------------------------------------------------------------
  const SVG = {
    mew: `<img class="sym-portrait sym-portrait-mew" src="assets/mew.jpg?v=2" alt="Mew" draggable="false" />`,
    mewtwo: `<img class="sym-portrait sym-portrait-mewtwo" src="assets/mewtwo.jpg?v=2" alt="Mewtwo" draggable="false" />`,
    joy: `<img class="sym-portrait sym-portrait-joy" src="assets/nurse-joy.jpg?v=7" alt="Nurse Joy" draggable="false" />`,
    latias: `<span class="sym-crop sym-crop-latias"><img src="assets/latias-latios.webp?v=8" alt="Latias" draggable="false" /></span>`,
    latios: `<span class="sym-crop sym-crop-latios"><img src="assets/latias-latios.webp?v=8" alt="Latios" draggable="false" /></span>`,
    master: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Master Ball">
        <defs>
          <radialGradient id="mbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#5ce1e6" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#5ce1e6" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="54" fill="url(#mbGlow)"/>
        <circle cx="60" cy="60" r="42" fill="#f7f7fb" stroke="#1e1533" stroke-width="5"/>
        <path d="M18 60 A42 42 0 0 1 102 60 Z" fill="#7c3aed" stroke="#1e1533" stroke-width="5"/>
        <!-- Side pink bumps -->
        <circle cx="34" cy="39" r="11" fill="#ec4899" stroke="#1e1533" stroke-width="2.5"/>
        <circle cx="86" cy="39" r="11" fill="#ec4899" stroke="#1e1533" stroke-width="2.5"/>
        <!-- M letter -->
        <path d="M48 44 L51 30 L60 40 L69 30 L72 44" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Band & center button -->
        <rect x="17" y="55" width="86" height="10" fill="#1e1533"/>
        <circle cx="60" cy="60" r="13" fill="#ffffff" stroke="#1e1533" stroke-width="5"/>
        <circle cx="60" cy="60" r="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
        <ellipse cx="44" cy="28" rx="9" ry="4" transform="rotate(-24 44 28)" fill="#fff" opacity="0.35"/>
      </svg>
    `,
    ultra: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ultra Ball">
        <circle cx="60" cy="60" r="41" fill="#f8fafc" stroke="#151224" stroke-width="5"/>
        <path d="M19 60 A41 41 0 0 1 101 60 Z" fill="#27273a" stroke="#151224" stroke-width="5"/>
        <!-- Gold H stripes -->
        <path d="M36 27 L45 24 L45 55 L36 55 Z" fill="#ffd166"/>
        <path d="M75 24 L84 27 L84 55 L75 55 Z" fill="#ffd166"/>
        <path d="M45 24 Q60 20 75 24 L75 33 Q60 29 45 33 Z" fill="#ffd166"/>
        <rect x="18" y="55" width="84" height="10" fill="#151224"/>
        <circle cx="60" cy="60" r="12.5" fill="#ffffff" stroke="#151224" stroke-width="5"/>
        <circle cx="60" cy="60" r="5.5" fill="#cbd5e1"/>
      </svg>
    `,
    poke: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Poke Ball">
        <circle cx="60" cy="60" r="40" fill="#f8fafc" stroke="#1c152d" stroke-width="5"/>
        <path d="M20 60 A40 40 0 0 1 100 60 Z" fill="#ef4444" stroke="#1c152d" stroke-width="5"/>
        <rect x="19" y="55" width="82" height="10" fill="#1c152d"/>
        <circle cx="60" cy="60" r="12" fill="#ffffff" stroke="#1c152d" stroke-width="5"/>
        <circle cx="60" cy="60" r="5.5" fill="#e2e8f0"/>
        <ellipse cx="43" cy="36" rx="10" ry="4.5" transform="rotate(-28 43 36)" fill="#ffffff" opacity="0.45"/>
      </svg>
    `,
    candy: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rare Candy">
        <!-- Wrapper ends -->
        <path d="M18 44 L40 54 L40 66 L18 76 L24 60 Z" fill="#60a5fa" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M102 44 L80 54 L80 66 L102 76 L96 60 Z" fill="#60a5fa" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/>
        <!-- Body -->
        <rect x="34" y="34" width="52" height="52" rx="18" fill="#38bdf8" stroke="#1e3a8a" stroke-width="4"/>
        <path d="M46 42 Q60 36 74 42" fill="none" stroke="#e0f2fe" stroke-width="5" stroke-linecap="round"/>
        <circle cx="52" cy="60" r="6" fill="#fef08a"/>
        <circle cx="68" cy="60" r="4" fill="#bae6fd"/>
        <path d="M60 72 L62 67 L67 67 L63 70 L64 75 L60 72 L56 75 L57 70 L53 67 L58 67 Z" fill="#fff"/>
      </svg>
    `,
    fairy: `<img class="sym-badge sym-energy sym-energy-fairy" src="assets/fairy-energy.jpg?v=19" alt="Fairy Energy" draggable="false" />`,
    psychic: `<img class="sym-badge sym-energy sym-energy-psychic" src="assets/psychic-energy.jpg?v=19" alt="Psychic Energy" draggable="false" />`,
    egg: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lucky Egg">
        <defs>
          <radialGradient id="eggGrad" cx="40%" cy="32%" r="65%">
            <stop offset="0%" stop-color="#fffdf2"/>
            <stop offset="65%" stop-color="#fde68a"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </radialGradient>
        </defs>
        <path d="M60 18 C82 18, 94 49, 94 72 C94 92, 79 102, 60 102 C41 102, 26 92, 26 72 C26 49, 38 18, 60 18 Z" fill="url(#eggGrad)" stroke="#78350f" stroke-width="4.5"/>
        <circle cx="48" cy="56" r="8" fill="#ffffff" opacity="0.72"/>
        <circle cx="74" cy="70" r="10" fill="#fef3c7" opacity="0.8"/>
        <circle cx="55" cy="84" r="6" fill="#fef3c7" opacity="0.75"/>
        <path d="M48 34 Q54 27 62 29" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>
      </svg>
    `,
    ...(window.EXTRA_SVGS || {}),
    latias: `<span class="sym-crop sym-crop-latias"><img src="assets/latias-latios.webp?v=8" alt="Latias" draggable="false" /></span>`,
    latios: `<span class="sym-crop sym-crop-latios"><img src="assets/latias-latios.webp?v=8" alt="Latios" draggable="false" /></span>`,
    eevee: `<img class="sym-badge sym-badge-eevee" src="assets/eevee_icon.png?v=10" alt="Eevee" draggable="false" />`,
    vaporeon: `<img class="sym-badge sym-badge-vaporeon" src="assets/vaporeon_icon.png?v=10" alt="Vaporeon" draggable="false" />`,
    jolteon: `<img class="sym-badge sym-badge-jolteon" src="assets/jolteon_icon.png?v=10" alt="Jolteon" draggable="false" />`,
    flareon: `<img class="sym-badge sym-badge-flareon" src="assets/flareon_icon.png?v=10" alt="Flareon" draggable="false" />`,
    espeon: `<img class="sym-badge sym-badge-espeon" src="assets/espeon_icon.png?v=10" alt="Espeon" draggable="false" />`,
    umbreon: `<img class="sym-badge sym-badge-umbreon" src="assets/umbreon_icon.png?v=10" alt="Umbreon" draggable="false" />`,
    leafeon: `<img class="sym-badge sym-badge-leafeon" src="assets/leafeon_icon.png?v=10" alt="Leafeon" draggable="false" />`,
    glaceon: `<img class="sym-badge sym-badge-glaceon" src="assets/glaceon_icon.png?v=10" alt="Glaceon" draggable="false" />`,
    sylveon: `<img class="sym-badge sym-badge-sylveon" src="assets/sylveon_icon.png?v=10" alt="Sylveon" draggable="false" />`,
  };

  // ---------------------------------------------------------------------------
  // Game Configuration
  // ---------------------------------------------------------------------------
  const SYMBOLS = [
    { id: "mewtwo", name: "Mewtwo", tag: "JACKPOT", payout: 50, weight: 5, role: "Top Jackpot" },
    { id: "mew", name: "Mew", tag: "WILD 2×", payout: 40, weight: 5, role: "Wild (2× win)" },
    { id: "master", name: "Master Ball", tag: "BONUS", payout: 0, weight: 6, role: "3× = 8 Free Spins" },
    { id: "joy", name: "Nurse Joy", tag: "NURSE JOY", payout: 25, weight: 8, role: "3× = Pokémon Center!" },
    // Eon Duo
    { id: "latios", name: "Latios", tag: "LATIOS", payout: 36, weight: 5, role: "Latios & Latias (mixed 3× = 30×)" },
    { id: "latias", name: "Latias", tag: "LATIAS", payout: 36, weight: 5, role: "Latios & Latias (mixed 3× = 30×)" },
    // Eevee & all 8 evolutions
    { id: "eevee", name: "Eevee", tag: "EEVEE", payout: 20, weight: 7, role: "Eevee Family (mixed 3× = 12×)" },
    { id: "vaporeon", name: "Vaporeon", tag: "VAPOREON", payout: 28, weight: 5, role: "Eeveelution (mixed 3× = 12×)" },
    { id: "jolteon", name: "Jolteon", tag: "JOLTEON", payout: 28, weight: 5, role: "Eeveelution (mixed 3× = 12×)" },
    { id: "flareon", name: "Flareon", tag: "FLAREON", payout: 28, weight: 5, role: "Eeveelution (mixed 3× = 12×)" },
    { id: "espeon", name: "Espeon", tag: "ESPEON", payout: 28, weight: 5, role: "Eeveelution (mixed 3× = 12×)" },
    { id: "umbreon", name: "Umbreon", tag: "UMBREON", payout: 28, weight: 5, role: "Eeveelution (mixed 3× = 12×)" },
    { id: "leafeon", name: "Leafeon", tag: "LEAFEON", payout: 28, weight: 5, role: "Eeveelution (mixed 3× = 12×)" },
    { id: "glaceon", name: "Glaceon", tag: "GLACEON", payout: 28, weight: 5, role: "Eeveelution (mixed 3× = 12×)" },
    { id: "sylveon", name: "Sylveon", tag: "SYLVEON", payout: 28, weight: 5, role: "Eeveelution (mixed 3× = 12×)" },
    // All 5 Eevee Evolution Stones
    { id: "water_stone", name: "Water Stone", tag: "WATER STONE", payout: 16, weight: 5, role: "Stone Set (mixed 3× = 8×)" },
    { id: "thunder_stone", name: "Thunder Stone", tag: "THUNDER STONE", payout: 16, weight: 5, role: "Stone Set (mixed 3× = 8×)" },
    { id: "fire_stone", name: "Fire Stone", tag: "FIRE STONE", payout: 16, weight: 5, role: "Stone Set (mixed 3× = 8×)" },
    { id: "leaf_stone", name: "Leaf Stone", tag: "LEAF STONE", payout: 16, weight: 5, role: "Stone Set (mixed 3× = 8×)" },
    { id: "ice_stone", name: "Ice Stone", tag: "ICE STONE", payout: 16, weight: 5, role: "Stone Set (mixed 3× = 8×)" },
    // Classic symbols
    { id: "ultra", name: "Ultra Ball", tag: "", payout: 20, weight: 6, role: "High Tier" },
    { id: "poke", name: "Poké Ball", tag: "", payout: 12, weight: 8, role: "Mid Tier" },
    { id: "candy", name: "Rare Candy", tag: "", payout: 10, weight: 8, role: "Mid Tier" },
    { id: "psychic", name: "Psychic Energy", tag: "PSYCHIC ENERGY", payout: 10, weight: 9, role: "Energy Symbol" },
    { id: "fairy", name: "Fairy Energy", tag: "FAIRY ENERGY", payout: 10, weight: 8, role: "Energy Symbol" },
    { id: "egg", name: "Lucky Egg", tag: "", payout: 6, weight: 9, role: "3× = 10 Legendary Free Spins" },
  ];

  const EON_SET = new Set(["latios", "latias"]);
  const EEVEE_SET = new Set([
    "eevee",
    "vaporeon",
    "jolteon",
    "flareon",
    "espeon",
    "umbreon",
    "leafeon",
    "glaceon",
    "sylveon",
  ]);
  const STONE_SET = new Set([
    "water_stone",
    "thunder_stone",
    "fire_stone",
    "leaf_stone",
    "ice_stone",
  ]);

  const SYMBOL_MAP = Object.fromEntries(SYMBOLS.map((s) => [s.id, s]));

  // 5 paylines: array of [rowForCol0, rowForCol1, rowForCol2]
  const PAYLINES = [
    { id: 0, label: "Center", color: "#ffd166", rows: [1, 1, 1] },
    { id: 1, label: "Top", color: "#5ce1e6", rows: [0, 0, 0] },
    { id: 2, label: "Bottom", color: "#b892ff", rows: [2, 2, 2] },
    { id: 3, label: "Diagonal ↘", color: "#ff7ad9", rows: [0, 1, 2] },
    { id: 4, label: "Diagonal ↗", color: "#6ef2a5", rows: [2, 1, 0] },
  ];

  const BET_STEPS = [25, 50, 100, 200, 500];
  const STORAGE_KEY = "mew_mewtwo_slots_v1";

  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------
  const state = {
    credits: 1000,
    betIndex: 1, // 50 total bet (10 per line)
    jackpot: 25000,
    freeSpins: 0,
    spinning: false,
    autoRemaining: 0,
    soundOn: true,
    legendaryMode: false,
    legendarySpins: 0,
    legendaryBag: [],
    lastLegendarySym: null,
    unlockedAnims: [],
    grid: [
      ["mew", "mewtwo", "master"],
      ["psychic", "mewtwo", "candy"],
      ["egg", "ultra", "poke"],
    ],
    history: [],
    stopRequested: false,
    activeTimers: [],
  };

  function isLegendaryActive() {
    return state.legendaryMode || state.legendarySpins > 0;
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && typeof saved.credits === "number") {
        state.credits = Math.max(0, Math.floor(saved.credits));
        if (typeof saved.jackpot === "number") {
          state.jackpot = Math.max(25000, Math.floor(saved.jackpot));
        }
        if (typeof saved.betIndex === "number") {
          state.betIndex = Math.min(BET_STEPS.length - 1, Math.max(0, saved.betIndex));
        }
        if (typeof saved.legendaryMode === "boolean") {
          state.legendaryMode = saved.legendaryMode;
        }
        if (typeof saved.legendarySpins === "number") {
          state.legendarySpins = Math.max(0, Math.floor(saved.legendarySpins));
        }
        if (Array.isArray(saved.unlockedAnims)) {
          state.unlockedAnims = Array.from(
            new Set(saved.unlockedAnims.filter((id) => Boolean(SYMBOL_MAP[id])))
          );
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          credits: state.credits,
          jackpot: state.jackpot,
          betIndex: state.betIndex,
          legendaryMode: state.legendaryMode,
          legendarySpins: state.legendarySpins,
          unlockedAnims: state.unlockedAnims,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }

  // ---------------------------------------------------------------------------
  // DOM Elements
  // ---------------------------------------------------------------------------
  const el = {
    marqueeMew: document.getElementById("marqueeMew"),
    marqueeMewtwo: document.getElementById("marqueeMewtwo"),
    cabinet: document.querySelector(".cabinet"),
    modePill: document.getElementById("modePill"),
    modeText: document.getElementById("modeText"),
    unlockProgress: document.getElementById("unlockProgress"),
    statusBanner: document.getElementById("statusBanner"),
    statusText: document.getElementById("statusText"),
    jackpotDisplay: document.getElementById("jackpotDisplay"),
    creditsDisplay: document.getElementById("creditsDisplay"),
    betDisplay: document.getElementById("betDisplay"),
    winDisplay: document.getElementById("winDisplay"),
    freeSpinsDisplay: document.getElementById("freeSpinsDisplay"),
    strips: [
      document.getElementById("strip0"),
      document.getElementById("strip1"),
      document.getElementById("strip2"),
    ],
    cols: Array.from(document.querySelectorAll(".reel-col")),
    paylineSvg: document.getElementById("paylineSvg"),
    plDots: Array.from(document.querySelectorAll(".pl-dot")),
    spinBtn: document.getElementById("spinBtn"),
    spinBtnText: document.getElementById("spinBtnText"),
    leverBtn: document.getElementById("leverBtn"),
    betDownBtn: document.getElementById("betDownBtn"),
    betUpBtn: document.getElementById("betUpBtn"),
    maxBetBtn: document.getElementById("maxBetBtn"),
    autoBtn: document.getElementById("autoBtn"),
    autoCount: document.getElementById("autoCount"),
    soundBtn: document.getElementById("soundBtn"),
    soundIcon: document.getElementById("soundIcon"),
    refillBtn: document.getElementById("refillBtn"),
    paytableBtn: document.getElementById("paytableBtn"),
    paytableModal: document.getElementById("paytableModal"),
    closePaytableBtn: document.getElementById("closePaytableBtn"),
    paytableGrid: document.getElementById("paytableGrid"),
    historyList: document.getElementById("historyList"),
    fxCanvas: document.getElementById("fxCanvas"),
    pkmnCenterOverlay: document.getElementById("pkmnCenterOverlay"),
    pcJoySpotlight: document.getElementById("pcJoySpotlight"),
    pcTray: document.getElementById("pcTray"),
    pcMsg: document.getElementById("pcMsg"),
    pcReward: document.getElementById("pcReward"),
    elementalOverlay: document.getElementById("elementalOverlay"),
  };

  // ---------------------------------------------------------------------------
  // Web Audio Synth (zero external assets)
  // ---------------------------------------------------------------------------
  let audioCtx = null;

  function ensureAudio() {
    if (!state.soundOn) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.08, type = "triangle", gainVal = 0.06, slideTo = null) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function sfxSpinStart() {
    playTone(220, 0.11, "sawtooth", 0.04, 480);
  }

  function sfxReelStop(colIndex) {
    playTone(135 + colIndex * 28, 0.09, "square", 0.05, 92);
  }

  function sfxTick() {
    playTone(620, 0.03, "sine", 0.02);
  }

  function sfxWin(isBig = false) {
    const notes = isBig ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [440, 554.37, 659.25];
    notes.forEach((n, i) => {
      setTimeout(() => playTone(n, isBig ? 0.24 : 0.16, "triangle", 0.075), i * 80);
    });
  }

  function sfxBonus() {
    const notes = [392, 493.88, 587.33, 783.99, 987.77, 1174.66];
    notes.forEach((n, i) => {
      setTimeout(() => playTone(n, 0.22, "sine", 0.08, n * 1.06), i * 75);
    });
  }

  function sfxMewtwoJackpot() {
    const notes = [196, 293.66, 392, 587.33, 783.99, 1174.66, 1567.98];
    notes.forEach((n, i) => {
      setTimeout(() => playTone(n, 0.34, "sawtooth", 0.055), i * 70);
    });
  }

  // Classic 5-note Pokemon Center healing chime (B4-B4-B4-G#4-E5)
  function sfxPokemonCenter() {
    const melody = [
      { f: 493.88, d: 0.14, t: 0 },
      { f: 493.88, d: 0.14, t: 190 },
      { f: 493.88, d: 0.14, t: 380 },
      { f: 415.30, d: 0.16, t: 570 },
      { f: 659.25, d: 0.42, t: 770 },
    ];
    melody.forEach((n) => {
      setTimeout(() => playTone(n.f, n.d, "triangle", 0.095), n.t);
      setTimeout(() => playTone(n.f * 2, n.d * 0.8, "sine", 0.03), n.t);
    });
  }

  function sfxLegendaryUnlock() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    notes.forEach((n, i) => {
      setTimeout(() => playTone(n, 0.24, "triangle", 0.08, n * 1.02), i * 65);
    });
  }

  function markAnimationUnlocked(symId) {
    if (!SYMBOL_MAP[symId]) return false;
    if (state.unlockedAnims.includes(symId)) return false;
    state.unlockedAnims.push(symId);
    saveState();
    return true;
  }

  let elemTimer = null;

  const EEVEE_ELEMENT_CONFIG = {
    vaporeon: {
      title: "💧 Vaporeon • Hydro Pump!",
      palette: ["#38bdf8", "#bae6fd", "#0284c7", "#ffffff"],
      notes: [392, 493.88, 587.33, 783.99],
      type: "sine",
    },
    jolteon: {
      title: "⚡ Jolteon • Thunderbolt!",
      palette: ["#facc15", "#fef08a", "#ffffff", "#eab308"],
      notes: [880, 1174.66, 987.77, 1318.51, 1567.98],
      type: "sawtooth",
    },
    flareon: {
      title: "🔥 Flareon • Flamethrower!",
      palette: ["#f97316", "#facc15", "#ef4444", "#fff7ed"],
      notes: [261.63, 329.63, 392, 523.25],
      type: "sawtooth",
    },
    espeon: {
      title: "🔮 Espeon • Psychic!",
      palette: ["#e879f9", "#c084fc", "#fdf4ff", "#a855f7"],
      notes: [523.25, 659.25, 830.61, 1046.5],
      type: "triangle",
    },
    umbreon: {
      title: "🌙 Umbreon • Moonlight!",
      palette: ["#facc15", "#fef08a", "#94a3b8", "#334155"],
      notes: [220, 261.63, 329.63, 440],
      type: "sine",
    },
    leafeon: {
      title: "🍃 Leafeon • Leaf Storm!",
      palette: ["#4ade80", "#bef264", "#22c55e", "#dcfce7"],
      notes: [349.23, 440, 523.25, 698.46],
      type: "triangle",
    },
    glaceon: {
      title: "❄️ Glaceon • Blizzard!",
      palette: ["#67e8f9", "#e0f2fe", "#ffffff", "#0891b2"],
      notes: [659.25, 783.99, 1046.5, 1318.51],
      type: "sine",
    },
    sylveon: {
      title: "🎀 Sylveon • Moonblast!",
      palette: ["#f9a8d4", "#f472b6", "#38bdf8", "#ffffff"],
      notes: [587.33, 739.99, 880, 1174.66],
      type: "triangle",
    },
    eevee: {
      title: "⭐ Eevee • Swift!",
      palette: ["#fbbf24", "#fef3c7", "#ffffff", "#d97706"],
      notes: [523.25, 659.25, 783.99, 1046.5],
      type: "triangle",
    },
    mew: {
      title: "✨ Mew • Miracle Wild!",
      palette: ["#ff85d0", "#ffd9f2", "#ffffff", "#c77dff"],
      notes: [587.33, 739.99, 880, 1174.66, 1479.98],
      type: "sine",
    },
    mewtwo: {
      title: "⚡ Mewtwo • Psystrike!",
      palette: ["#c77dff", "#ffd166", "#9b5de5", "#ffffff"],
      notes: [196, 293.66, 392, 587.33, 783.99, 1174.66],
      type: "sawtooth",
    },
    master: {
      title: "🟣 Master Ball • Caught!",
      palette: ["#5ce1e6", "#a855f7", "#ec4899", "#ffffff"],
      notes: [392, 523.25, 659.25, 783.99, 1046.5],
      type: "triangle",
    },
    ultra: {
      title: "🟡 Ultra Ball • Catch!",
      palette: ["#fde047", "#facc15", "#ffffff", "#3f3f46"],
      notes: [349.23, 440, 587.33, 783.99],
      type: "triangle",
    },
    poke: {
      title: "🔴 Poké Ball • Gotcha!",
      palette: ["#ef4444", "#ffffff", "#fca5a5", "#fee2e2"],
      notes: [329.63, 440, 523.25, 659.25],
      type: "triangle",
    },
    fairy: {
      title: "💖 Fairy Energy • Charm!",
      palette: ["#f472b6", "#fbcfe8", "#ffffff", "#db2777"],
      notes: [587.33, 783.99, 987.77, 1174.66],
      type: "sine",
    },
    psychic: {
      title: "🔮 Psychic Energy • Mind Wave!",
      palette: ["#d946ef", "#f5d0fe", "#a855f7", "#ffffff"],
      notes: [440, 554.37, 659.25, 880],
      type: "triangle",
    },
    candy: {
      title: "🍬 Rare Candy • Level Up!",
      palette: ["#38bdf8", "#fde047", "#ffffff", "#60a5fa"],
      notes: [523.25, 659.25, 783.99, 1046.5, 1318.51],
      type: "triangle",
    },
    water_stone: {
      title: "💧 Water Stone • Splash!",
      palette: ["#38bdf8", "#bae6fd", "#0284c7", "#ffffff"],
      notes: [392, 493.88, 587.33, 783.99],
      type: "sine",
    },
    thunder_stone: {
      title: "⚡ Thunder Stone • Surge!",
      palette: ["#facc15", "#4ade80", "#fef08a", "#ffffff"],
      notes: [783.99, 1046.5, 932.33, 1318.51],
      type: "sawtooth",
    },
    fire_stone: {
      title: "🔥 Fire Stone • Ember!",
      palette: ["#fb923c", "#fde047", "#ea580c", "#fff7ed"],
      notes: [293.66, 369.99, 440, 587.33],
      type: "sawtooth",
    },
    leaf_stone: {
      title: "🍃 Leaf Stone • Bloom!",
      palette: ["#4ade80", "#bef264", "#16a34a", "#dcfce7"],
      notes: [349.23, 440, 523.25, 698.46],
      type: "triangle",
    },
    ice_stone: {
      title: "❄️ Ice Stone • Frost!",
      palette: ["#67e8f9", "#e0f2fe", "#22d3ee", "#ffffff"],
      notes: [659.25, 783.99, 1046.5, 1318.51],
      type: "sine",
    },
    latios: {
      title: "💙 Latios • Luster Purge!",
      palette: ["#60a5fa", "#bfdbfe", "#38bdf8", "#ffffff"],
      notes: [440, 587.33, 739.99, 880, 1174.66],
      type: "triangle",
    },
    latias: {
      title: "❤️ Latias • Mist Ball!",
      palette: ["#fb7185", "#fecdd3", "#f43f5e", "#ffffff"],
      notes: [523.25, 659.25, 830.61, 1046.5, 1318.51],
      type: "sine",
    },
    egg: {
      title: "🥚 Lucky Egg • Lucky Boost!",
      palette: ["#fde047", "#fef3c7", "#f59e0b", "#ffffff"],
      notes: [523.25, 659.25, 783.99, 1046.5],
      type: "triangle",
    },
  };

  function triggerEeveeElement(symId) {
    const cfg = EEVEE_ELEMENT_CONFIG[symId];
    if (!cfg || !el.elementalOverlay) return false;
    if (elemTimer) clearTimeout(elemTimer);

    const newlyUnlocked = markAnimationUnlocked(symId);
    const ov = el.elementalOverlay;
    ov.className = `elemental-overlay elem-${symId}`;
    ov.innerHTML = "";

    if (symId === "vaporeon" || symId === "water_stone") {
      ov.innerHTML += `<span class="elem-ripple"></span><span class="elem-ripple" style="animation-delay:0.45s"></span>`;
      for (let i = 0; i < 16; i++) {
        const sz = 10 + Math.random() * 18;
        ov.innerHTML += `<span class="elem-particle elem-bubble" style="width:${sz}px;height:${sz}px;left:${8 + Math.random() * 84}%;bottom:0;animation-delay:${(Math.random() * 0.8).toFixed(2)}s"></span>`;
      }
    } else if (symId === "jolteon" || symId === "thunder_stone") {
      ov.innerHTML += `
        <svg class="elem-bolt" viewBox="0 0 300 300" preserveAspectRatio="none">
          <polyline points="55,0 38,95 82,112 45,215 92,232 62,300" fill="none" stroke-width="5"/>
          <polyline points="235,0 210,82 252,108 198,210 245,235 220,300" fill="none" stroke-width="5"/>
          <polyline points="150,0 130,115 170,130 142,240 165,300" fill="none" stroke-width="4" opacity="0.85"/>
        </svg>`;
    } else if (symId === "flareon" || symId === "fire_stone") {
      for (let i = 0; i < 18; i++) {
        const w = 18 + Math.random() * 24;
        const h = w * 1.45;
        ov.innerHTML += `<span class="elem-particle elem-flame" style="width:${w}px;height:${h}px;left:${5 + Math.random() * 88}%;bottom:-10px;animation-delay:${(Math.random() * 0.7).toFixed(2)}s"></span>`;
      }
    } else if (symId === "espeon") {
      ov.innerHTML += `<span class="elem-psi-ring"></span><span class="elem-psi-ring" style="animation-delay:0.4s"></span><span class="elem-psi-ring" style="animation-delay:0.8s"></span>`;
    } else if (symId === "umbreon") {
      ov.innerHTML += `<span class="elem-moon-ring"></span><span class="elem-moon-ring" style="animation-delay:0.45s"></span>`;
    } else if (symId === "leafeon" || symId === "leaf_stone") {
      for (let i = 0; i < 16; i++) {
        const sz = 14 + Math.random() * 14;
        ov.innerHTML += `<span class="elem-particle elem-leaf" style="width:${sz}px;height:${sz}px;top:${Math.random() * 75}%;left:${Math.random() * 40}%;animation-delay:${(Math.random() * 0.65).toFixed(2)}s"></span>`;
      }
    } else if (symId === "glaceon" || symId === "ice_stone") {
      for (let i = 0; i < 24; i++) {
        const sz = 5 + Math.random() * 9;
        ov.innerHTML += `<span class="elem-particle elem-snow" style="width:${sz}px;height:${sz}px;left:${4 + Math.random() * 92}%;top:0;animation-delay:${(Math.random() * 0.85).toFixed(2)}s"></span>`;
      }
    } else if (symId === "candy") {
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        const dx = Math.round(Math.cos(ang) * 145);
        const dy = Math.round(Math.sin(ang) * 145);
        ov.innerHTML += `<span class="elem-particle elem-star" style="--dx:${dx}px;--dy:${dy}px;color:${i % 2 === 0 ? "#fde047" : "#e0f2fe"};font-size:${16 + Math.random() * 12}px;animation-delay:${(Math.random() * 0.25).toFixed(2)}s">${i % 2 === 0 ? "★" : "▲"}</span>`;
      }
    } else if (symId === "sylveon") {
      ov.innerHTML += `<span class="elem-ribbon" style="top:28%"></span><span class="elem-ribbon" style="top:64%;animation-delay:0.4s"></span>`;
    } else if (symId === "eevee") {
      for (let i = 0; i < 14; i++) {
        const ang = (i / 14) * Math.PI * 2;
        const dx = Math.round(Math.cos(ang) * 140);
        const dy = Math.round(Math.sin(ang) * 140);
        ov.innerHTML += `<span class="elem-particle elem-star" style="--dx:${dx}px;--dy:${dy}px;font-size:${16 + Math.random() * 14}px;animation-delay:${(Math.random() * 0.25).toFixed(2)}s">★</span>`;
      }
    } else if (symId === "latios") {
      for (let i = 0; i < 6; i++) {
        ov.innerHTML += `<span class="elem-streak" style="top:${14 + i * 14}%;background:linear-gradient(90deg,transparent,#60a5fa,#ffffff,#38bdf8,transparent);animation-delay:${(i * 0.14).toFixed(2)}s"></span>`;
      }
      ov.innerHTML += `<span class="elem-psi-ring" style="border-color:#93c5fd;box-shadow:0 0 22px #3b82f6"></span><span class="elem-psi-ring" style="border-color:#e0f2fe;animation-delay:0.4s"></span>`;
    } else if (symId === "latias") {
      for (let i = 0; i < 5; i++) {
        ov.innerHTML += `<span class="elem-streak" style="top:${16 + i * 16}%;background:linear-gradient(90deg,transparent,#fb7185,#ffffff,#fecdd3,transparent);animation-delay:${(i * 0.16).toFixed(2)}s"></span>`;
      }
      for (let i = 0; i < 12; i++) {
        const sz = 18 + Math.random() * 20;
        ov.innerHTML += `<span class="elem-particle elem-mist-orb" style="width:${sz}px;height:${sz}px;left:${6 + Math.random() * 86}%;bottom:0;animation-delay:${(Math.random() * 0.65).toFixed(2)}s"></span>`;
      }
    } else if (symId === "egg") {
      ov.innerHTML += `<span class="elem-psi-ring" style="border-color:#fde047;box-shadow:0 0 24px #f59e0b"></span><span class="elem-psi-ring" style="border-color:#fffbeb;animation-delay:0.4s"></span>`;
      for (let i = 0; i < 14; i++) {
        const ang = (i / 14) * Math.PI * 2;
        const dx = Math.round(Math.cos(ang) * 140);
        const dy = Math.round(Math.sin(ang) * 140);
        ov.innerHTML += `<span class="elem-particle elem-star" style="--dx:${dx}px;--dy:${dy}px;color:${i % 2 === 0 ? "#fde047" : "#ffffff"};font-size:${16 + Math.random() * 14}px;animation-delay:${(Math.random() * 0.25).toFixed(2)}s">${i % 2 === 0 ? "★" : "✦"}</span>`;
      }
    } else if (symId === "mew") {
      ov.innerHTML += `<span class="elem-psi-ring" style="border-color:#ffc2e7"></span><span class="elem-psi-ring" style="border-color:#fff;animation-delay:0.4s"></span>`;
      for (let i = 0; i < 16; i++) {
        const sz = 10 + Math.random() * 16;
        ov.innerHTML += `<span class="elem-particle elem-bubble" style="width:${sz}px;height:${sz}px;left:${6 + Math.random() * 86}%;bottom:0;border-color:#ffc2e7;background:radial-gradient(circle,#fff,#ff85d0);animation-delay:${(Math.random() * 0.6).toFixed(2)}s"></span>`;
      }
    } else if (symId === "mewtwo") {
      ov.innerHTML += `
        <svg class="elem-bolt" viewBox="0 0 300 300" preserveAspectRatio="none" style="stroke:#e879f9;filter:drop-shadow(0 0 12px #9b5de5)">
          <polyline points="40,0 75,90 35,120 80,220 45,300" fill="none" stroke-width="5"/>
          <polyline points="260,0 220,95 265,125 215,225 250,300" fill="none" stroke-width="5"/>
        </svg>
        <span class="elem-psi-ring" style="border-color:#d8b4fe;box-shadow:0 0 24px #9b5de5"></span>
        <span class="elem-psi-ring" style="border-color:#ffd166;animation-delay:0.35s"></span>`;
    } else if (symId === "master" || symId === "ultra" || symId === "poke") {
      const ringColor = symId === "master" ? "#5ce1e6" : symId === "ultra" ? "#fde047" : "#ef4444";
      ov.innerHTML += `<span class="elem-capture-ring" style="color:${ringColor};border-color:${ringColor}"></span><span class="elem-capture-ring" style="color:#fff;animation-delay:0.35s"></span><span class="elem-capture-ring" style="color:${ringColor};animation-delay:0.7s"></span>`;
    } else if (symId === "fairy") {
      for (let i = 0; i < 14; i++) {
        const ang = (i / 14) * Math.PI * 2;
        const dx = Math.round(Math.cos(ang) * 145);
        const dy = Math.round(Math.sin(ang) * 145);
        ov.innerHTML += `<span class="elem-particle elem-star" style="--dx:${dx}px;--dy:${dy}px;color:#ffd9f2;text-shadow:0 0 14px #ec4899;font-size:${16 + Math.random() * 14}px;animation-delay:${(Math.random() * 0.25).toFixed(2)}s">♥</span>`;
      }
      ov.innerHTML += `<span class="elem-psi-ring" style="border-color:#f9a8d4"></span>`;
    } else if (symId === "psychic") {
      ov.innerHTML += `<span class="elem-psi-ring" style="border-color:#e879f9"></span><span class="elem-psi-ring" style="border-color:#c026d3;animation-delay:0.35s"></span><span class="elem-psi-ring" style="border-color:#f5d0fe;animation-delay:0.7s"></span>`;
    }

    ov.innerHTML += `<div class="elem-banner">${cfg.title}</div>`;
    ov.hidden = false;

    // Elemental synth arpeggio
    cfg.notes.forEach((f, i) => {
      setTimeout(() => playTone(f, 0.22, cfg.type, 0.065), i * 85);
    });
    spawnParticles(65, cfg.palette);

    elemTimer = setTimeout(() => {
      ov.hidden = true;
    }, 2600);

    return newlyUnlocked;
  }

  let pcTimer = null;

  function triggerPokemonCenterTheme(healAmount) {
    if (pcTimer) clearTimeout(pcTimer);
    const newlyUnlocked = markAnimationUnlocked("joy");
    document.body.classList.add("pokemon-center-theme");
    el.modeText.textContent = "POKÉMON CENTER • HEALED";
    el.pcJoySpotlight.innerHTML = SVG.joy;
    el.pcReward.textContent = `+${formatNum(healAmount)} HEAL BONUS`;
    el.pcMsg.textContent = "Welcome to the Pokémon Center! Restoring your luck!";
    el.pkmnCenterOverlay.querySelectorAll(".pc-sparkle").forEach((n) => n.remove());
    for (let i = 0; i < 16; i++) {
      const sp = document.createElement("span");
      sp.className = "pc-sparkle";
      sp.textContent = i % 2 === 0 ? "♥" : "+";
      sp.style.left = `${6 + Math.random() * 88}%`;
      sp.style.bottom = "8px";
      sp.style.fontSize = `${14 + Math.random() * 16}px`;
      sp.style.animationDelay = `${(Math.random() * 0.9).toFixed(2)}s`;
      sp.style.color = i % 3 === 0 ? "#ffffff" : "#ff2e6e";
      el.pkmnCenterOverlay.appendChild(sp);
    }
    el.pkmnCenterOverlay.hidden = false;

    const balls = Array.from(el.pcTray.querySelectorAll(".pc-ball"));
    balls.forEach((b) => b.classList.remove("lit"));
    balls.forEach((b, i) => {
      setTimeout(() => b.classList.add("lit"), i * 155);
    });

    sfxPokemonCenter();
    spawnParticles(75, ["#ff7ab6", "#ffffff", "#ffe4ef", "#ff2e6e", "#ffd166"]);

    pcTimer = setTimeout(() => {
      el.pkmnCenterOverlay.hidden = true;
      pcTimer = setTimeout(() => {
        document.body.classList.remove("pokemon-center-theme");
        updateUI();
      }, 2800);
    }, 3400);

    return newlyUnlocked;
  }

  // ---------------------------------------------------------------------------
  // Particle FX Canvas
  // ---------------------------------------------------------------------------
  const fxCtx = el.fxCanvas.getContext("2d");
  let particles = [];
  let fxRaf = null;

  function resizeCanvas() {
    el.fxCanvas.width = window.innerWidth;
    el.fxCanvas.height = window.innerHeight;
  }

  function spawnParticles(count = 40, palette = ["#ff85d0", "#c77dff", "#ffd166", "#5ce1e6"]) {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.42;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 9;
      particles.push({
        x: cx + (Math.random() - 0.5) * 140,
        y: cy + (Math.random() - 0.5) * 80,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        size: 4 + Math.random() * 6,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
        decay: 0.012 + Math.random() * 0.014,
      });
    }
    if (!fxRaf) loopParticles();
  }

  function loopParticles() {
    fxCtx.clearRect(0, 0, el.fxCanvas.width, el.fxCanvas.height);
    particles = particles.filter((p) => p.life > 0);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.life -= p.decay;
      fxCtx.globalAlpha = Math.max(0, p.life);
      fxCtx.fillStyle = p.color;
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fxCtx.fill();
    }
    fxCtx.globalAlpha = 1;
    if (particles.length > 0) {
      fxRaf = requestAnimationFrame(loopParticles);
    } else {
      fxRaf = null;
    }
  }

  // ---------------------------------------------------------------------------
  // Helpers & RNG
  // ---------------------------------------------------------------------------
  function getTotalBet() {
    return BET_STEPS[state.betIndex];
  }

  function getLineBet() {
    return getTotalBet() / PAYLINES.length;
  }

  function pickSymbol(freeSpinBoost = false) {
    const weights = SYMBOLS.map((s) => {
      if (freeSpinBoost && (s.id === "mew" || s.id === "mewtwo")) {
        return s.weight * 1.9;
      }
      return s.weight;
    });
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    for (let i = 0; i < SYMBOLS.length; i++) {
      r -= weights[i];
      if (r <= 0) return SYMBOLS[i].id;
    }
    return "egg";
  }

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function nextLegendarySymbol() {
    if (state.legendaryBag.length === 0) {
      const bag = shuffleArray(SYMBOLS.map((s) => s.id));
      // Avoid repeating the previous spin's icon right across a bag refill
      if (bag.length > 1 && bag[bag.length - 1] === state.lastLegendarySym) {
        [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
      }
      state.legendaryBag = bag;
    }
    const sym = state.legendaryBag.pop();
    state.lastLegendarySym = sym;
    return sym;
  }

  function isUnintendedComboLine(grid, targetLineId) {
    for (const line of PAYLINES) {
      if (line.id === targetLineId) continue;
      const syms = [grid[0][line.rows[0]], grid[1][line.rows[1]], grid[2][line.rows[2]]];
      if (
        syms.every((s) => EON_SET.has(s)) ||
        syms.every((s) => EEVEE_SET.has(s)) ||
        syms.every((s) => STONE_SET.has(s))
      ) {
        return true;
      }
    }
    return false;
  }

  function generateLegendaryGrid() {
    const targetSym = nextLegendarySymbol();
    const targetLine = PAYLINES[Math.floor(Math.random() * PAYLINES.length)];
    // Exclude specials & the target so filler cells never override the target icon's animation
    const excluded = new Set(["mew", "mewtwo", "master", "joy", targetSym]);
    const fillerPool = SYMBOLS.map((s) => s.id).filter((id) => !excluded.has(id));

    for (let attempt = 0; attempt < 24; attempt++) {
      const picks = shuffleArray([...fillerPool]).slice(0, 6);
      const grid = [[null, null, null], [null, null, null], [null, null, null]];
      targetLine.rows.forEach((r, c) => {
        grid[c][r] = targetSym;
      });
      let idx = 0;
      for (let c = 0; c < 3; c++) {
        for (let r = 0; r < 3; r++) {
          if (grid[c][r] === null) {
            grid[c][r] = picks[idx++];
          }
        }
      }
      if (!isUnintendedComboLine(grid, targetLine.id)) {
        return grid;
      }
    }

    // Fallback: use only non-set classic symbols as fillers
    const safeFillers = shuffleArray(["ultra", "poke", "candy", "psychic", "fairy", "egg"].filter((id) => id !== targetSym));
    const fallbackPool = safeFillers.length >= 6 ? safeFillers : [...safeFillers, "water_stone"];
    const grid = [[null, null, null], [null, null, null], [null, null, null]];
    targetLine.rows.forEach((r, c) => {
      grid[c][r] = targetSym;
    });
    let idx = 0;
    for (let c = 0; c < 3; c++) {
      for (let r = 0; r < 3; r++) {
        if (grid[c][r] === null) {
          grid[c][r] = fallbackPool[idx++ % fallbackPool.length];
        }
      }
    }
    return grid;
  }

  function formatNum(n) {
    return Math.floor(n).toLocaleString();
  }

  function cellHtml(symId, extraClass = "") {
    const sym = SYMBOL_MAP[symId];
    const tag = sym.tag ? `<span class="symbol-tag">${sym.tag}</span>` : "";
    return `<div class="symbol-cell sym-${symId} ${extraClass}" data-sym="${symId}">${SVG[symId]}${tag}</div>`;
  }

  function renderInitialReels() {
    for (let c = 0; c < 3; c++) {
      el.strips[c].innerHTML = state.grid[c].map((symId) => cellHtml(symId)).join("");
      el.strips[c].style.transition = "none";
      el.strips[c].style.transform = "translate3d(0, 0, 0)";
    }
  }

  function preloadPortraits() {
    const urls = [
      "assets/mew.jpg?v=2",
      "assets/mewtwo.jpg?v=2",
      "assets/nurse-joy.jpg?v=7",
      "assets/latias-latios.webp?v=8",
      "assets/eevee_icon.png?v=10",
      "assets/vaporeon_icon.png?v=10",
      "assets/jolteon_icon.png?v=10",
      "assets/flareon_icon.png?v=10",
      "assets/espeon_icon.png?v=10",
      "assets/umbreon_icon.png?v=10",
      "assets/leafeon_icon.png?v=10",
      "assets/glaceon_icon.png?v=10",
      "assets/sylveon_icon.png?v=10",
      "assets/fairy-energy.jpg?v=19",
      "assets/psychic-energy.jpg?v=19",
    ];
    urls.forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
    });
  }

  function updateUI() {
    el.creditsDisplay.textContent = formatNum(state.credits);
    el.betDisplay.textContent = formatNum(getTotalBet());
    el.jackpotDisplay.textContent = formatNum(state.jackpot);
    el.freeSpinsDisplay.textContent = state.freeSpins + state.legendarySpins;
    el.soundIcon.textContent = state.soundOn ? "SFX: ON" : "SFX: OFF";
    el.soundBtn.setAttribute("aria-pressed", String(state.soundOn));

    const inLegendaryFree = state.legendarySpins > 0;
    const inFree = state.freeSpins > 0 || inLegendaryFree;
    const inCenter = document.body.classList.contains("pokemon-center-theme");
    const inLegendary = isLegendaryActive();
    el.cabinet.classList.toggle("free-spins-mode", inFree);
    el.cabinet.classList.toggle("legendary-mode", inLegendary);
    el.cabinet.classList.toggle("legendary-free-spins", inLegendaryFree);
    document.body.classList.toggle("legendary-theme", inLegendary);
    el.modePill.setAttribute("aria-pressed", String(inLegendary));
    el.modePill.title = state.legendaryMode
      ? "Legendary Mode active (every spin gives a 3-match animation). Press to return to Standard Mode."
      : inLegendaryFree
      ? `${state.legendarySpins} Legendary Free Spins remaining! Press to keep Legendary Mode unlocked.`
      : "Match 3× Lucky Eggs in Standard Mode for 10 Legendary Free Spins — or press here to toggle Legendary Mode!";
    el.modeText.textContent = inCenter
      ? "POKÉMON CENTER • HEALED"
      : inLegendaryFree
      ? `LEGENDARY • ${state.legendarySpins} FREE`
      : state.legendaryMode && state.freeSpins > 0
      ? "LEGENDARY • FREE SPINS 2×"
      : state.legendaryMode
      ? "LEGENDARY MODE"
      : state.freeSpins > 0
      ? "FREE SPINS • 2× WINS"
      : "STANDARD MODE";

    el.betDownBtn.disabled = state.spinning || state.betIndex === 0 || inFree;
    el.betUpBtn.disabled = state.spinning || state.betIndex === BET_STEPS.length - 1 || inFree;
    el.maxBetBtn.disabled = state.spinning || state.betIndex === BET_STEPS.length - 1 || inFree;

    el.spinBtn.classList.toggle("stopping", state.spinning);
    if (state.spinning) {
      el.spinBtnText.textContent = "STOP";
    } else if (inFree) {
      el.spinBtnText.textContent = "FREE SPIN";
    } else {
      el.spinBtnText.textContent = "SPIN";
    }

    el.autoBtn.classList.toggle("active", state.autoRemaining > 0);
    el.autoBtn.setAttribute("aria-pressed", String(state.autoRemaining > 0));
    el.autoCount.textContent = state.autoRemaining > 0 ? state.autoRemaining : 10;
  }

  function setStatus(text, tone = "") {
    el.statusText.textContent = text;
    el.statusBanner.classList.remove("win", "bonus");
    if (tone) el.statusBanner.classList.add(tone);
  }

  function addHistory(text, kind = "miss") {
    state.history.unshift({ text, kind });
    if (state.history.length > 8) state.history.pop();
    el.historyList.innerHTML = state.history
      .map((item) => `<span class="history-chip ${item.kind}">${item.text}</span>`)
      .join("");
  }

  function clearHighlights() {
    el.paylineSvg.innerHTML = "";
    el.plDots.forEach((d) => d.classList.remove("active"));
    document.querySelectorAll(".symbol-cell.win-cell").forEach((c) => c.classList.remove("win-cell"));
  }

  function drawPaylineOverlay(winningLines) {
    const rowY = [50, 150, 250];
    const colX = [50, 150, 250];

    const paths = winningLines.map(({ line }) => {
      const d = line.rows
        .map((r, c) => `${c === 0 ? "M" : "L"} ${colX[c]} ${rowY[r]}`)
        .join(" ");
      return `<path d="${d}" stroke="${line.color}" style="color:${line.color}" />`;
    });
    el.paylineSvg.innerHTML = paths.join("");

    winningLines.forEach(({ line }) => {
      el.plDots
        .filter((d) => Number(d.dataset.line) === line.id)
        .forEach((d) => d.classList.add("active"));

      line.rows.forEach((r, c) => {
        const cell = el.strips[c].children[r];
        if (cell) cell.classList.add("win-cell");
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Win Evaluation
  // ---------------------------------------------------------------------------
  function evaluateGrid(grid, isFreeSpin) {
    const lineBet = getLineBet();
    const winningLines = [];
    let totalWin = 0;
    let hitJackpot = false;

    for (const line of PAYLINES) {
      const syms = [grid[0][line.rows[0]], grid[1][line.rows[1]], grid[2][line.rows[2]]];
      if (syms.includes("master")) continue; // Master Ball only acts as Scatter

      const nonWilds = syms.filter((s) => s !== "mew");
      if (nonWilds.length === 0) {
        // 3x Mew!
        let amt = SYMBOL_MAP.mew.payout * lineBet;
        if (isFreeSpin) amt *= 2;
        totalWin += amt;
        winningLines.push({ line, symbol: "mew", amount: amt, usedWild: false });
      } else if (nonWilds.every((s) => s === nonWilds[0])) {
        const matchSym = nonWilds[0];
        const usedWild = syms.includes("mew");
        let amt = SYMBOL_MAP[matchSym].payout * lineBet;
        if (usedWild) amt *= 2; // Mew doubles the line win!
        if (isFreeSpin) amt *= 2;

        if (matchSym === "mewtwo" && line.id === 0 && !usedWild) {
          hitJackpot = true;
          amt += state.jackpot;
        }

        totalWin += amt;
        winningLines.push({ line, symbol: matchSym, amount: amt, usedWild });
      } else if (nonWilds.every((s) => EON_SET.has(s))) {
        const usedWild = syms.includes("mew");
        let amt = 30 * lineBet;
        if (usedWild) amt *= 2;
        if (isFreeSpin) amt *= 2;
        totalWin += amt;
        winningLines.push({ line, symbol: "latios", amount: amt, usedWild, combo: "Eon Duo" });
      } else if (nonWilds.every((s) => EEVEE_SET.has(s))) {
        const usedWild = syms.includes("mew");
        let amt = 12 * lineBet;
        if (usedWild) amt *= 2;
        if (isFreeSpin) amt *= 2;
        totalWin += amt;
        winningLines.push({ line, symbol: "eevee", amount: amt, usedWild, combo: "Eeveelution Chain" });
      } else if (nonWilds.every((s) => STONE_SET.has(s))) {
        const usedWild = syms.includes("mew");
        let amt = 8 * lineBet;
        if (usedWild) amt *= 2;
        if (isFreeSpin) amt *= 2;
        totalWin += amt;
        winningLines.push({ line, symbol: "water_stone", amount: amt, usedWild, combo: "Evolution Stone Set" });
      }
    }

    // Count Master Ball scatters, Nurse Joy healing symbols, and Lucky Eggs anywhere
    let scatterCount = 0;
    const scatterCells = [];
    let joyCount = 0;
    const joyCells = [];
    let eggCount = 0;
    const eggCells = [];
    for (let c = 0; c < 3; c++) {
      for (let r = 0; r < 3; r++) {
        if (grid[c][r] === "master") {
          scatterCount++;
          scatterCells.push([c, r]);
        } else if (grid[c][r] === "joy") {
          joyCount++;
          joyCells.push([c, r]);
        } else if (grid[c][r] === "egg") {
          eggCount++;
          eggCells.push([c, r]);
        }
      }
    }

    const bonusTriggered = scatterCount >= 3;
    const healTriggered = joyCount >= 3;
    const eggLineWin = winningLines.some((w) => w.symbol === "egg");
    const eggMatched = eggLineWin || eggCount >= 3;
    return {
      totalWin,
      winningLines,
      scatterCount,
      scatterCells,
      bonusTriggered,
      joyCount,
      joyCells,
      healTriggered,
      eggCount,
      eggCells,
      eggMatched,
      hitJackpot,
    };
  }

  // ---------------------------------------------------------------------------
  // Spin Logic
  // ---------------------------------------------------------------------------
  function animateWinCounter(target) {
    if (target <= 0) {
      el.winDisplay.textContent = "0";
      return;
    }
    const start = performance.now();
    const duration = Math.min(900, 320 + target * 0.25);
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.winDisplay.textContent = formatNum(target * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function finishSpin(outcome, usedFreeSpin, usedLegendarySpin = false) {
    state.spinning = false;
    state.stopRequested = false;

    let unlockedSym = null;
    let triggeredEggAnim = false;
    const eggTriggersLegendary =
      outcome.eggMatched &&
      !state.legendaryMode &&
      !usedLegendarySpin &&
      state.legendarySpins === 0;

    if (outcome.totalWin > 0) {
      state.credits += outcome.totalWin;
      drawPaylineOverlay(outcome.winningLines);
      animateWinCounter(outcome.totalWin);

      if (outcome.hitJackpot) {
        state.jackpot = 25000;
        el.cabinet.classList.remove("jackpot-flash");
        void el.cabinet.offsetWidth;
        el.cabinet.classList.add("jackpot-flash");
        const isNew = triggerEeveeElement("mewtwo");
        if (isNew) unlockedSym = "mewtwo";
        setStatus(`⚡ MEWTWO PSYCHIC JACKPOT! Won ${formatNum(outcome.totalWin)}!${isNew ? ` • Unlocked (${state.unlockedAnims.length}/${SYMBOLS.length})!` : ""} ⚡`, "win");
        addHistory(`JACKPOT +${formatNum(outcome.totalWin)}`, "mega");
        sfxMewtwoJackpot();
        spawnParticles(95, ["#ffd166", "#c77dff", "#ff85d0", "#ffffff"]);
      } else {
        const hasMewOrMewtwo = outcome.winningLines.some(
          (w) => w.symbol === "mew" || w.symbol === "mewtwo" || w.usedWild || w.combo === "Eon Duo"
        );
        const comboHit = outcome.winningLines.find((w) => w.combo);
        const prefix = comboHit ? `${comboHit.combo}! ` : "";

        // Trigger signature animation for all symbols (Mew, Mewtwo, Eon Duo, Eeveelutions, Poké Balls, Energies, Rare Candy, Stones, Lucky Egg)
        const SPECIAL_ANIM_SET = new Set([
          "mewtwo", "mew", "latios", "latias", "ultra", "poke", "fairy", "psychic", "candy", "egg",
          "water_stone", "thunder_stone", "fire_stone", "leaf_stone", "ice_stone",
        ]);
        const mewtwoHit = outcome.winningLines.find((w) => !w.combo && w.symbol === "mewtwo");
        const mewHit = outcome.winningLines.find((w) => w.symbol === "mew");
        const eeveeMatch = outcome.winningLines.find((w) => !w.combo && EEVEE_SET.has(w.symbol));
        const otherMatch = outcome.winningLines.find((w) => !w.combo && SPECIAL_ANIM_SET.has(w.symbol));
        const stoneCombo = outcome.winningLines.find((w) => w.combo === "Evolution Stone Set");
        let animSym = null;
        if (mewtwoHit) animSym = "mewtwo";
        else if (mewHit) animSym = "mew";
        else if (eeveeMatch) animSym = eeveeMatch.symbol;
        else if (otherMatch) animSym = otherMatch.symbol;
        else if (stoneCombo) animSym = stoneCombo.symbol;

        let unlockSuffix = "";
        if (animSym && !outcome.healTriggered && !outcome.bonusTriggered) {
          const isNew = triggerEeveeElement(animSym);
          if (animSym === "egg") triggeredEggAnim = true;
          if (isNew) {
            unlockedSym = animSym;
            unlockSuffix = ` • New animation: ${SYMBOL_MAP[animSym].name} (${state.unlockedAnims.length}/${SYMBOLS.length})!`;
          }
        }

        setStatus(
          `${prefix}${outcome.winningLines.length} payline${outcome.winningLines.length > 1 ? "s" : ""} hit! Won ${formatNum(outcome.totalWin)} coins${usedFreeSpin ? " (2× Free Spin)" : ""}!${unlockSuffix}`,
          "win"
        );
        addHistory(`+${formatNum(outcome.totalWin)}`, hasMewOrMewtwo ? "mega" : "win");
        sfxWin(hasMewOrMewtwo);
        spawnParticles(hasMewOrMewtwo ? 55 : 28);
      }
    } else {
      el.winDisplay.textContent = "0";
      if (!outcome.bonusTriggered && !eggTriggersLegendary) {
        setStatus("No match this time. Spin again!");
        addHistory("—", "miss");
      }
    }

    if (eggTriggersLegendary) {
      state.legendarySpins += 10;
      outcome.eggCells.forEach(([c, r]) => {
        const cell = el.strips[c].children[r];
        if (cell) cell.classList.add("win-cell");
      });
      if (!triggeredEggAnim && !outcome.healTriggered && !outcome.bonusTriggered) {
        const isNew = triggerEeveeElement("egg");
        if (isNew) unlockedSym = "egg";
      }
      sfxLegendaryUnlock();
      spawnParticles(85, ["#ffd166", "#fde047", "#ff85d0", "#5ce1e6", "#ffffff"]);
      addHistory("LEGENDARY +10 FS", "mega");
      const eggWinNote = outcome.totalWin > 0 ? ` Won ${formatNum(outcome.totalWin)} coins!` : "";
      const unlockNote = unlockedSym === "egg" ? ` • Unlocked (${state.unlockedAnims.length}/${SYMBOLS.length})!` : "";
      setStatus(
        `🥚 3× LUCKY EGG! LEGENDARY MODE UNLOCKED: 10 FREE SPINS!${eggWinNote}${unlockNote} 🥚`,
        "bonus"
      );
    }

    if (outcome.bonusTriggered) {
      state.freeSpins += 8;
      outcome.scatterCells.forEach(([c, r]) => {
        const cell = el.strips[c].children[r];
        if (cell) cell.classList.add("win-cell");
      });
      const isNew = !outcome.healTriggered ? triggerEeveeElement("master") : false;
      if (isNew) unlockedSym = "master";
      setStatus(
        `✦ 3× MASTER BALL! +8 PSYCHIC LINK FREE SPINS (2× WINS)!${eggTriggersLegendary ? " + 10 LEGENDARY FS!" : ""}${isNew ? ` • Unlocked (${state.unlockedAnims.length}/${SYMBOLS.length})!` : ""} ✦`,
        "bonus"
      );
      addHistory("BONUS +8 FS", "mega");
      sfxBonus();
      spawnParticles(70, ["#5ce1e6", "#ff85d0", "#c77dff", "#ffffff"]);
    }

    if (outcome.healTriggered) {
      const topUp = state.credits < 1000 ? 1000 - state.credits : 0;
      const healAmount = 500 + topUp;
      state.credits += healAmount;
      outcome.joyCells.forEach(([c, r]) => {
        const cell = el.strips[c].children[r];
        if (cell) cell.classList.add("win-cell");
      });
      animateWinCounter(outcome.totalWin + healAmount);
      const isNew = triggerPokemonCenterTheme(healAmount);
      if (isNew) unlockedSym = "joy";
      setStatus(
        `♥ 3× NURSE JOY! Pokémon Center Heal: +${formatNum(healAmount)} coins!${eggTriggersLegendary ? " + 10 LEGENDARY FS!" : ""}${isNew ? ` • Unlocked (${state.unlockedAnims.length}/${SYMBOLS.length})!` : ""} ♥`,
        "bonus"
      );
      addHistory(`HEAL +${formatNum(healAmount)}`, "mega");
    }

    if (usedLegendarySpin && state.legendarySpins === 0 && !state.legendaryMode) {
      const returnDest = state.freeSpins > 0 ? `${state.freeSpins} Free Spins` : "Standard Mode";
      el.statusText.textContent = `${el.statusText.textContent} • Legendary Free Spins complete — returning to ${returnDest}!`;
    }

    if (unlockedSym) buildPaytable();

    saveState();
    updateUI();

    // Auto-spin or Free Spin continuation check
    if (state.autoRemaining > 0) {
      state.autoRemaining--;
      updateUI();
      if (state.credits >= getTotalBet() || state.freeSpins > 0 || state.legendarySpins > 0) {
        const t = setTimeout(() => {
          if (!state.spinning) spin();
        }, 720);
        state.activeTimers.push(t);
      } else {
        state.autoRemaining = 0;
        updateUI();
      }
    }
  }

  function spin() {
    if (state.spinning) {
      // Allow slam-stop
      state.stopRequested = true;
      return;
    }

    const usedLegendarySpin = state.legendarySpins > 0;
    const usedFreeSpin = usedLegendarySpin || state.freeSpins > 0;
    const bet = getTotalBet();

    if (usedLegendarySpin) {
      state.legendarySpins--;
    } else if (state.freeSpins > 0) {
      state.freeSpins--;
    } else {
      if (state.credits < bet) {
        setStatus("Not enough credits! Click REFILL for 1,000 free coins.");
        state.autoRemaining = 0;
        updateUI();
        return;
      }
      state.credits -= bet;
      state.jackpot += Math.max(5, Math.floor(bet * 0.1));
    }

    const useLegendaryGrid = state.legendaryMode || usedLegendarySpin;

    state.spinning = true;
    state.stopRequested = false;
    el.pkmnCenterOverlay.hidden = true;
    if (elemTimer) {
      clearTimeout(elemTimer);
      elemTimer = null;
    }
    if (el.elementalOverlay) el.elementalOverlay.hidden = true;
    clearHighlights();
    el.winDisplay.textContent = "0";
    setStatus(
      usedLegendarySpin
        ? `Legendary Free Spin (${state.legendarySpins} left) — guaranteed 3-match animation (2× wins)!`
        : state.legendaryMode
        ? usedFreeSpin
          ? "Legendary Free Spin — guaranteed 3-match animation (2× wins)!"
          : "Legendary Spin — guaranteed 3-match animation!"
        : usedFreeSpin
        ? "Free Spin active — 2× wins & boosted Mew/Mewtwo!"
        : "Spinning..."
    );
    updateUI();
    sfxSpinStart();

    // Animate lever pull
    el.leverBtn.classList.add("pulled");
    setTimeout(() => el.leverBtn.classList.remove("pulled"), 260);

    // Pre-generate outcome grid
    const nextGrid = useLegendaryGrid
      ? generateLegendaryGrid()
      : [0, 1, 2].map(() =>
          [0, 1, 2].map(() => pickSymbol(usedFreeSpin))
        );

    const firstCell = el.strips[0].firstElementChild;
    const cellHeight = firstCell
      ? firstCell.getBoundingClientRect().height
      : el.cols[0].clientHeight / 3;
    let finishedCols = 0;

    for (let c = 0; c < 3; c++) {
      const col = el.cols[c];
      const strip = el.strips[c];
      const spinItems = 12 + c * 5;
      const items = [...state.grid[c]];
      for (let i = 0; i < spinItems; i++) {
        items.push(pickSymbol(false));
      }
      items.push(...nextGrid[c]);

      strip.getAnimations().forEach((a) => a.cancel());
      strip.innerHTML = items.map((s) => cellHtml(s)).join("");
      strip.style.transition = "none";
      strip.style.transform = "translate3d(0, 0, 0)";
      col.classList.remove("settled-pop");
      col.classList.add("spinning");

      const targetOffset = -Math.round((items.length - 3) * cellHeight);
      const kickUp = Math.round(cellHeight * 0.12);
      const overshoot = Math.round(cellHeight * 0.1);
      const durationMs = 1050 + c * 360;

      // Subtle mechanical ticks
      const tickTimer = setInterval(() => {
        if (!state.spinning) clearInterval(tickTimer);
        else if (Math.random() < 0.42) sfxTick();
      }, 105);

      let settled = false;
      const settle = () => {
        if (settled) return;
        settled = true;
        clearInterval(tickTimer);
        clearInterval(stopWatcher);
        strip.getAnimations().forEach((a) => a.cancel());
        col.classList.remove("spinning");
        strip.innerHTML = nextGrid[c].map((s) => cellHtml(s)).join("");
        strip.style.transform = "translate3d(0, 0, 0)";
        col.classList.remove("settled-pop");
        void col.offsetWidth;
        col.classList.add("settled-pop");
        sfxReelStop(c);

        finishedCols++;
        if (finishedCols === 3) {
          state.grid = nextGrid;
          const outcome = evaluateGrid(nextGrid, usedFreeSpin);
          finishSpin(outcome, usedFreeSpin, usedLegendarySpin);
        }
      };

      const anim = strip.animate(
        [
          { transform: "translate3d(0, 0, 0)", offset: 0 },
          { transform: `translate3d(0, ${kickUp}px, 0)`, offset: 0.06 },
          { transform: `translate3d(0, ${Math.round(targetOffset * 0.88)}px, 0)`, offset: 0.72 },
          { transform: `translate3d(0, ${targetOffset - overshoot}px, 0)`, offset: 0.91 },
          { transform: `translate3d(0, ${targetOffset}px, 0)`, offset: 1 },
        ],
        {
          duration: durationMs,
          easing: "cubic-bezier(0.22, 0.78, 0.25, 1)",
          fill: "forwards",
        }
      );

      anim.onfinish = settle;
      anim.oncancel = () => clearInterval(tickTimer);

      // Watch for slam-stop request (fast smooth finish instead of harsh snap)
      const stopWatcher = setInterval(() => {
        if (!state.spinning) {
          clearInterval(stopWatcher);
        } else if (state.stopRequested) {
          clearInterval(stopWatcher);
          try {
            anim.playbackRate = 4.2;
          } catch {
            settle();
          }
        }
      }, 35);
    }
  }

  // ---------------------------------------------------------------------------
  // Paytable Modal
  // ---------------------------------------------------------------------------
  function buildPaytable() {
    const unlockedSet = new Set(state.unlockedAnims);
    if (el.unlockProgress) {
      el.unlockProgress.innerHTML = `Animations Unlocked: <strong>${unlockedSet.size} / ${SYMBOLS.length}</strong>`;
    }
    el.paytableGrid.innerHTML = SYMBOLS.map((sym) => {
      const isUnlocked = unlockedSet.has(sym.id);
      const payText =
        sym.id === "master"
          ? "3× = 8 Free Spins"
          : sym.id === "joy"
          ? "3× = Pokémon Center (+500)"
          : sym.id === "egg"
          ? "3× = 6× bet + 10 Legendary FS"
          : `3× = ${sym.payout}× line bet`;
      return `
        <div class="pt-row${isUnlocked ? " unlocked" : ""}">
          ${isUnlocked ? `<span class="pt-unlocked-tag">UNLOCKED</span>` : ""}
          <div class="pt-icon">${SVG[sym.id]}</div>
          <div>
            <div class="pt-name">${sym.name}</div>
            <div class="pt-pay">${payText}</div>
            <div class="pt-role">${sym.role}</div>
          </div>
        </div>
      `;
    }).join("");
  }

  // ---------------------------------------------------------------------------
  // Event Wiring
  // ---------------------------------------------------------------------------
  function wireEvents() {
    el.spinBtn.addEventListener("click", spin);
    el.leverBtn.addEventListener("click", spin);

    el.modePill.addEventListener("click", () => {
      state.legendaryMode = !state.legendaryMode;
      saveState();
      updateUI();
      if (state.legendaryMode) {
        sfxLegendaryUnlock();
        spawnParticles(75, ["#ffd166", "#fde047", "#ff85d0", "#5ce1e6", "#c77dff"]);
        setStatus("★ LEGENDARY MODE UNLOCKED! Every spin lands a 3-match icon that unlocks an animation! ★", "bonus");
      } else if (state.legendarySpins > 0) {
        playTone(440, 0.1, "triangle", 0.05);
        setStatus(`${state.legendarySpins} Legendary Free Spins remaining! They return to Standard Mode when finished.`);
      } else {
        playTone(392, 0.12, "triangle", 0.06, 293.66);
        setStatus("Returned to Standard Mode. Match 3× Lucky Eggs for 10 Legendary Free Spins — or press STANDARD MODE anytime!");
      }
    });

    el.betDownBtn.addEventListener("click", () => {
      if (state.betIndex > 0) {
        state.betIndex--;
        saveState();
        updateUI();
        playTone(320, 0.05, "sine", 0.04);
      }
    });

    el.betUpBtn.addEventListener("click", () => {
      if (state.betIndex < BET_STEPS.length - 1) {
        state.betIndex++;
        saveState();
        updateUI();
        playTone(420, 0.05, "sine", 0.04);
      }
    });

    el.maxBetBtn.addEventListener("click", () => {
      state.betIndex = BET_STEPS.length - 1;
      saveState();
      updateUI();
      playTone(540, 0.08, "triangle", 0.05);
    });

    el.autoBtn.addEventListener("click", () => {
      if (state.autoRemaining > 0) {
        state.autoRemaining = 0;
        updateUI();
      } else {
        state.autoRemaining = 10;
        updateUI();
        if (!state.spinning) spin();
      }
    });

    el.soundBtn.addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      updateUI();
      if (state.soundOn) playTone(520, 0.06, "sine", 0.05);
    });

    el.refillBtn.addEventListener("click", () => {
      state.credits = Math.max(state.credits, 1000);
      saveState();
      updateUI();
      setStatus("Credits refilled to 1,000 coins!", "win");
      playTone(660, 0.12, "triangle", 0.06, 880);
    });

    el.paytableBtn.addEventListener("click", () => {
      buildPaytable();
      el.paytableModal.hidden = false;
    });

    el.closePaytableBtn.addEventListener("click", () => {
      el.paytableModal.hidden = true;
    });

    el.paytableModal.addEventListener("click", (e) => {
      if (e.target === el.paytableModal) el.paytableModal.hidden = true;
    });

    window.addEventListener("keydown", (e) => {
      if (e.code === "Space" && el.paytableModal.hidden) {
        e.preventDefault();
        spin();
      } else if (e.key === "Escape") {
        el.paytableModal.hidden = true;
      }
    });

    window.addEventListener("resize", resizeCanvas);
  }

  // ---------------------------------------------------------------------------
  // Init
  // ---------------------------------------------------------------------------
  function init() {
    loadState();
    preloadPortraits();
    resizeCanvas();
    el.marqueeMew.innerHTML = SVG.mew;
    el.marqueeMewtwo.innerHTML = SVG.mewtwo;
    renderInitialReels();
    buildPaytable();
    wireEvents();
    updateUI();
  }

  init();
})();
