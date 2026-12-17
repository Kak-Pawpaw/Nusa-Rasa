// ============================================================================
// 0. SYNTHESIZED NUSANTARA AUDIO ENGINE (Web Audio API - 100% Bebas Error File)
// ============================================================================
let audioCtx = null;
let audioMuted = false;
let bgmTimer = null;

function ensureAudioCtx() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
}

function playTone(freq, type, duration, vol = 0.18, delay = 0) {
  if (audioMuted) return;
  ensureAudioCtx();
  if (!audioCtx) return;
  try {
    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch (e) {}
}

// Tangga nada Pentatonis Slendro Nusantara (Hz)
const SLENDRO = [261.63, 293.66, 349.23, 392.00, 440.00, 523.25, 587.33, 698.46];

const SFX = {
  benar: () => {
    playTone(523.25, 'sine', 0.14, 0.22, 0);
    playTone(698.46, 'triangle', 0.22, 0.24, 0.08);
  },
  salah: () => {
    playTone(240, 'sawtooth', 0.18, 0.18, 0);
    playTone(180, 'sawtooth', 0.25, 0.18, 0.1);
  },
  racun: () => {
    playTone(150, 'square', 0.2, 0.22, 0);
    playTone(110, 'sawtooth', 0.32, 0.22, 0.12);
  },
  combo: () => {
    playTone(440, 'triangle', 0.12, 0.2, 0);
    playTone(587.33, 'triangle', 0.12, 0.2, 0.07);
    playTone(698.46, 'sine', 0.25, 0.25, 0.14);
  },
  tick: () => {
    playTone(440, 'sine', 0.1, 0.18, 0);
  },
  go: () => {
    playTone(523.25, 'triangle', 0.12, 0.22, 0);
    playTone(698.46, 'triangle', 0.35, 0.26, 0.1);
  },
  gameover: () => {
    [392, 349.23, 293.66, 220].forEach((f, i) => playTone(f, 'sawtooth', 0.25, 0.18, i * 0.14));
  },
  win: () => {
    [261.63, 349.23, 392.00, 523.25, 698.46].forEach((f, i) => playTone(f, 'triangle', 0.26, 0.22, i * 0.11));
  },
  mouthOpen: () => {
    playTone(349.23, 'sine', 0.06, 0.06, 0);
  },
  mouthClose: () => {
    playTone(523.25, 'sine', 0.08, 0.1, 0);
  }
};

function startBGM(type) {
  stopBGM();
  if (audioMuted) return;
  let step = 0;
  const menuPattern = [0, 2, 3, 4, 5, 4, 2, 1];
  const gamePattern = [0, 2, 4, 5, 3, 5, 6, 5];
  const intervalMs = type === 'menu' ? 420 : 280;
  bgmTimer = setInterval(() => {
    if (audioMuted) return;
    const pat = type === 'menu' ? menuPattern : gamePattern;
    const noteIdx = pat[step % pat.length];
    playTone(SLENDRO[noteIdx], 'sine', 0.24, 0.05, 0);
    step++;
  }, intervalMs);
}

function stopBGM() {
  if (bgmTimer) {
    clearInterval(bgmTimer);
    bgmTimer = null;
  }
}

function toggleAudioMute() {
  audioMuted = !audioMuted;
  const btn = document.getElementById('btn-toggle-audio');
  if (audioMuted) {
    stopBGM();
    btn.textContent = '🔇 Suara: Bisu';
  } else {
    ensureAudioCtx();
    btn.textContent = '🔊 Suara: Aktif';
    if (gState.phase === 'playing') startBGM('game');
  }
}

// ============================================================================
// 1. NUSANTARA STARFIELD & BATIK ORNAMENT BACKGROUND
// ============================================================================
const bgCanvas = document.getElementById('bg-canvas');
const bgCtx = bgCanvas.getContext('2d');
const STARS = Array.from({ length: 110 }, () => ({
  x: Math.random() * 1920,
  y: Math.random() * 1080,
  r: Math.random() * 1.8 + 0.4,
  s: Math.random() * 0.35 + 0.08,
  gold: Math.random() < 0.45
}));

function drawBG() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

  const grad = bgCtx.createLinearGradient(0, 0, 0, bgCanvas.height);
  grad.addColorStop(0, '#07120e');
  grad.addColorStop(0.65, '#0d1f18');
  grad.addColorStop(1, '#122b20');
  bgCtx.fillStyle = grad;
  bgCtx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);

  STARS.forEach(s => {
    s.x += s.s;
    if (s.x > bgCanvas.width) s.x = 0;
    bgCtx.beginPath();
    bgCtx.arc(s.x, s.y % bgCanvas.height, s.r, 0, Math.PI * 2);
    bgCtx.fillStyle = s.gold
      ? 'rgba(241, 196, 15, 0.42)'
      : 'rgba(46, 204, 113, 0.32)';
    bgCtx.fill();
  });

  requestAnimationFrame(drawBG);
}
drawBG();

// ============================================================================
// 2. DATA MISI KEARIFAN PANGAN LOKAL NUSANTARA (IT-CAS 2026)
// ============================================================================
const MISSIONS = [
  {
    id: 'mata',
    title: 'Mata Tajam Nusantara 👁️',
    emoji: '👁️',
    nutrient: 'Vitamin A & Beta-Karoten',
    region: 'Jawa Barat & Sumatera Utara',
    desc: 'Tangkap pangan lokal kaya Vitamin A!',
    color: '#e67e22',
    targets: ['🥕', '🍠', '🥭', '🌽'],
    labelTarget: '🥕 Wortel Brastagi • 🍠 Ubi Cilembu • 🥭 Mangga Gedong • 🌽 Jagung Bose NTT',
    fact: 'Ubi Cilembu (Jawa Barat) dan Wortel Brastagi kaya Beta-Karoten (Pro-Vitamin A) yang menjaga ketajaman penglihatan pelajar Indonesia.'
  },
  {
    id: 'imun',
    title: 'Perisai Imun Nusantara 🛡️',
    emoji: '🛡️',
    nutrient: 'Vitamin C & Antioksidan',
    region: 'Kalimantan Barat & Jawa',
    desc: 'Tangkap buah lokal peningkat imun!',
    color: '#e74c3c',
    targets: ['🍊', '🍋', '🍍', '🍓'],
    labelTarget: '🍊 Jeruk Pontianak • 🍋 Lemon Cui • 🍍 Nanas Subang • 🍓 Stroberi Ciwidey',
    fact: 'Jeruk Pontianak dan Nanas Subang kaya Vitamin C alami serta enzim bromelain untuk memperkuat daya tahan tubuh terhadap infeksi.'
  },
  {
    id: 'tulang',
    title: 'Tulang Kokoh Pesisir 🦴',
    emoji: '🦴',
    nutrient: 'Kalsium & Fosfor',
    region: 'Pesisir Nusantara & Boyolali',
    desc: 'Tangkap sumber Kalsium lokal!',
    color: '#ecf0f1',
    targets: ['🐟', '🥛', '🥦', '🧀'],
    labelTarget: '🐟 Teri Nasi Pesisir • 🥛 Susu Boyolali • 🥦 Sayur Hijau • 🧀 Olahan Susu Lokal',
    fact: 'Ikan Teri Nasi yang dimakan bersama tulangnya serta Susu Segar Boyolali merupakan sumber kalsium tinggi pencegah osteoporosis dini.'
  },
  {
    id: 'otak',
    title: 'Otak Cerdas Emas 2045 🧠',
    emoji: '🧠',
    nutrient: 'Omega-3 & DHA Tinggi',
    region: 'Perairan Maluku & Sulawesi',
    desc: 'Tangkap nutrisi kecerdasan otak!',
    color: '#9b59b6',
    targets: ['🐟', '🐠', '🥑', '🥜'],
    labelTarget: '🐟 Ikan Kembung • 🐠 Ikan Cakalang • 🥑 Alpukat Mentega • 🥜 Kenari Maluku',
    fact: 'Tahukah kamu? Ikan Kembung lokal Indonesia memiliki kandungan Omega-3 (2,6 gram/100g) lebih tinggi dibanding ikan Salmon impor!'
  },
  {
    id: 'kulit',
    title: 'Sel Tangguh Tropis ✨',
    emoji: '✨',
    nutrient: 'Vitamin E & Lemak Sehat',
    region: 'Nusantara Tropis',
    desc: 'Tangkap pangan pelindung sel tubuh!',
    color: '#f39c12',
    targets: ['🥑', '🥥', '🥬', '🌻'],
    labelTarget: '🥑 Alpukat Lokal • 🥥 Kelapa Muda • 🥬 Sayur Bayam • 🌻 Kuaci Biji Matahari',
    fact: 'Alpukat Mentega dan Kelapa Muda Nusantara kaya antioksidan dan elektrolit alami yang menjaga regenerasi sel di iklim tropis.'
  },
  {
    id: 'energi',
    title: 'Energi Pangan Pokok ⚡',
    emoji: '⚡',
    nutrient: 'Karbohidrat Kompleks',
    region: 'Papua, Maluku & Gunungkidul',
    desc: 'Tangkap pangan pokok lokal berenergi!',
    color: '#f1c40f',
    targets: ['🍚', '🥣', '🥔', '🍌'],
    labelTarget: '🍚 Beras Merah • 🥣 Sagu Papeda • 🥔 Singkong Tiwul • 🍌 Pisang Kepok',
    fact: 'Diversifikasi pangan lokal seperti Sagu Papeda (Papua) dan Singkong Tiwul memiliki indeks glikemik rendah dan memberi energi tahan lama.'
  },
  {
    id: 'otot',
    title: 'Cegah Stunting Perkasa 💪',
    emoji: '💪',
    nutrient: 'Protein & Albumin Tinggi',
    region: 'Kalimantan & Jawa (Warisan UNESCO)',
    desc: 'Tangkap sumber protein pencegah stunting!',
    color: '#2ecc71',
    targets: ['🥚', '🍗', '🦐', '🫘'],
    labelTarget: '🥚 Telur Kampung • 🍗 Ayam Lokal • 🦐 Udang Tambak • 🫘 Tempe Kedelai',
    fact: 'Tempe adalah kearifan lokal Indonesia yang diakui dunia: proses fermentasi kedelainya meningkatkan daya cerna protein dan kandungan Vitamin B12.'
  },
  {
    id: 'darah',
    title: 'Darah Sehat Bebas Anemia 🩸',
    emoji: '🩸',
    nutrient: 'Zat Besi (Fe) & Folat',
    region: 'Nusa Tenggara Timur & Sulawesi',
    desc: 'Tangkap pangan kaya Zat Besi!',
    color: '#c0392b',
    targets: ['🥬', '🫘', '🥩', '🍎'],
    labelTarget: '🥬 Daun Kelor NTT • 🫘 Kacang Brenebon • 🥩 Daging Sapi Lokal • 🍎 Apel Malang',
    fact: 'Daun Kelor (Moringa) asal NTT dijuluki "Miracle Tree" oleh WHO karena kandungan zat besinya berkali-kali lipat lebih tinggi dari bayam biasa!'
  }
];

const PUSTAKA_ITEMS = [
  {
    title: '🐟 Ikan Kembung vs Salmon',
    origin: 'Perairan Nusantara',
    desc: 'Ikan Kembung lokal mengandung 2,6g Omega-3 per 100g (lebih tinggi dari Salmon impor 1,4g) dengan harga jauh lebih terjangkau bagi masyarakat.'
  },
  {
    title: '🥬 Daun Kelor (Marungga)',
    origin: 'Nusa Tenggara Timur (NTT)',
    desc: 'Superfood kearifan lokal NTT yang kaya Zat Besi, Kalsium, dan Protein. Sangat efektif mencegah anemia pada remaja dan stunting pada balita.'
  },
  {
    title: '🫘 Tempe Fermentasi Tradisional',
    origin: 'Jawa & Seluruh Indonesia',
    desc: 'Warisan budaya kuliner Nusantara. Fermentasi kapang Rhizopus memecah protein kompleks menjadi asam amino bebas yang mudah diserap tubuh.'
  },
  {
    title: '🥣 Sagu Papeda & Ubi Cilembu',
    origin: 'Papua, Maluku & Jawa Barat',
    desc: 'Pangan lokal sumber karbohidrat kompleks yang kaya serat pangan prebiotik, menjaga ketahanan pangan nasional dan kesehatan pencernaan.'
  },
  {
    title: '🍊 Jeruk Pontianak & Nanas Subang',
    origin: 'Kalimantan Barat & Jawa Barat',
    desc: 'Buah tropis asli Indonesia dengan kandungan Vitamin C tinggi yang membantu penyerapan zat besi di dalam tubuh hingga 3 kali lipat.'
  },
  {
    title: '🚫 Bahaya Ultra-Processed / Junk Food',
    origin: 'Tantangan Gizi Modern',
    desc: 'Makanan tinggi gula, garam, dan lemak trans memicu obesitas ganda dan defisiensi mikronutrisi pada generasi muda.'
  }
];

const ALL_FOOD = [
  '🥕', '🍠', '🥭', '🌽',
  '🍊', '🍋', '🍍', '🍓',
  '🐟', '🥛', '🥦', '🧀',
  '🐠', '🥑', '🥜', '🥥',
  '🥬', '🌻', '🍚', '🥣',
  '🥔', '🍌', '🥚', '🍗',
  '🦐', '🫘', '🥩', '🍎'
];
const JUNK = ['🍔', '🍟', '🍕', '🧁', '🥤', '🍩', '🍫', '🦠', '🍭'];

// ============================================================================
// 3. GAME STATE & STORAGE
// ============================================================================
let gState = {
  phase: 'intro',
  mission: null,
  score: 0,
  lives: 3,
  timeLeft: 60,
  combo: 0,
  inputMode: 'camera', // 'camera' | 'touch'
  cameraReady: false,
  mouthOpen: false,
  prevMouthOpen: false,
  mouthX: window.innerWidth / 2,
  mouthY: window.innerHeight * 0.72,
  entities: [],
  particles: [],
  floatingTexts: [],
  timerInterval: null,
  spawnInterval: null,
  animId: null,
  highScores: {}
};

function loadHighScores() {
  try {
    const raw = localStorage.getItem('nusagizi_itcas2026_scores');
    if (raw) gState.highScores = JSON.parse(raw) || {};
  } catch (e) {
    gState.highScores = {};
  }
}

function saveHighScore(missionId, score) {
  try {
    const prev = gState.highScores[missionId] || 0;
    if (score > prev) {
      gState.highScores[missionId] = score;
      localStorage.setItem('nusagizi_itcas2026_scores', JSON.stringify(gState.highScores));
    }
  } catch (e) {}
}
loadHighScores();

const gc = document.getElementById('gameCanvas');
const gx = gc.getContext('2d');
function resizeCanvas() {
  gc.width = window.innerWidth;
  gc.height = window.innerHeight;
  if (!gState.cameraReady) {
    gState.mouthX = gc.width / 2;
    gState.mouthY = gc.height * 0.72;
  }
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// ============================================================================
// 4. INPUT CONTROLS: MEDIAPIPE AR CAMERA + TOUCH/MOUSE FALLBACK
// ============================================================================
const MOUTH_TOP = 13, MOUTH_BOT = 14, LEFT_INNER = 308, RIGHT_INNER = 78;
const OPEN_RATIO = 0.055;
let faceMesh = null, camApi = null;

async function requestCamera() {
  ensureAudioCtx();
  const camVideo = document.getElementById('camVideo');
  const errEl = document.getElementById('cam-error');
  errEl.style.display = 'none';

  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('getUserMedia tidak didukung di lingkungan ini');
    }
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: 640, height: 480 }
    });
    camVideo.srcObject = stream;
    camVideo.style.display = 'block';

    if (typeof FaceMesh !== 'undefined' && typeof Camera !== 'undefined') {
      faceMesh = new FaceMesh({
        locateFile: f => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${f}`
      });
      faceMesh.setOptions({
        maxNumFaces: 1,
        refineLandmarks: true,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
      });
      faceMesh.onResults(onFaceResults);

      camApi = new Camera(camVideo, {
        onFrame: async () => {
          if (gState.inputMode === 'camera' && faceMesh) {
            await faceMesh.send({ image: camVideo });
          }
        },
        width: 640,
        height: 480
      });
      camApi.start();
    }

    gState.inputMode = 'camera';
    gState.cameraReady = true;
    updateModeUI();
    showScreen('screen-mission');
    buildMissionGrid();
    startBGM('menu');
  } catch (e) {
    console.warn('Kamera tidak tersedia, dapat menggunakan Mode Sentuh:', e);
    errEl.style.display = 'block';
  }
}

function startWithTouchMode() {
  ensureAudioCtx();
  gState.inputMode = 'touch';
  const camVideo = document.getElementById('camVideo');
  camVideo.style.display = 'none';
  updateModeUI();
  showScreen('screen-mission');
  buildMissionGrid();
  startBGM('menu');
}

function toggleInputMode() {
  ensureAudioCtx();
  if (gState.inputMode === 'camera') {
    gState.inputMode = 'touch';
    document.getElementById('camVideo').style.opacity = '0.12';
  } else {
    gState.inputMode = 'camera';
    document.getElementById('camVideo').style.opacity = '0.38';
    if (!gState.cameraReady) {
      requestCamera();
    }
  }
  updateModeUI();
}

function updateModeUI() {
  const btn = document.getElementById('btn-toggle-mode');
  const badge = document.getElementById('hud-mode-badge');
  const lbl = document.getElementById('mouth-label');
  if (gState.inputMode === 'camera') {
    btn.textContent = '📷 Mode: AR Kamera';
    btn.classList.add('active-mode');
    badge.textContent = 'Kontrol: 📷 Buka/Tutup Mulut (atau Sentuh)';
    lbl.textContent = 'Buka Mulut (😮) lalu Tutup (😋) untuk Makan!';
  } else {
    btn.textContent = '👆 Mode: Sentuh Layar';
    btn.classList.remove('active-mode');
    badge.textContent = 'Kontrol: 👆 Tahan & Lepas Jari untuk Makan';
    lbl.textContent = 'Tahan Geser = Buka 😮 | Lepas = Makan 😋!';
  }
}

function setMouthState(isOpen) {
  const ms = document.getElementById('mouth-status');
  const lbl = document.getElementById('mouth-label');

  if (isOpen !== gState.mouthOpen) {
    if (isOpen) {
      SFX.mouthOpen();
      ms.className = 'open';
      lbl.textContent = gState.inputMode === 'camera'
        ? '😮 Mulut Terbuka – Arahkan ke Makanan!'
        : '😮 Penangkap Terbuka – Lepas Jari untuk Makan!';
    } else {
      SFX.mouthClose();
      ms.className = 'closed';
      lbl.textContent = '😋 HAP! Mengunyah Makanan!';
    }
  }

  gState.prevMouthOpen = gState.mouthOpen;
  gState.mouthOpen = isOpen;

  if (gState.phase === 'playing' && gState.prevMouthOpen && !gState.mouthOpen) {
    tryEat();
  }
}

function onFaceResults(results) {
  if (gState.inputMode !== 'camera') return;
  if (!results.multiFaceLandmarks || !results.multiFaceLandmarks.length) return;
  const lm = results.multiFaceLandmarks[0];

  const top = lm[MOUTH_TOP], bot = lm[MOUTH_BOT];
  const mh = Math.abs(bot.y - top.y);
  const mw = Math.abs(lm[RIGHT_INNER].x - lm[LEFT_INNER].x);
  const ratio = mh / (mw || 0.01);

  const mouthCenterX = (top.x + bot.x) / 2;
  const mouthCenterY = (top.y + bot.y) / 2;
  gState.mouthX = (1 - mouthCenterX) * gc.width;
  gState.mouthY = mouthCenterY * gc.height;

  const isOpen = ratio > OPEN_RATIO;
  setMouthState(isOpen);
}

// Pointer / Touch Controls (Always active as assistive / fallback control)
function handlePointerDown(clientX, clientY) {
  if (gState.phase !== 'playing') return;
  ensureAudioCtx();
  gState.mouthX = clientX;
  gState.mouthY = clientY;
  setMouthState(true);
}

function handlePointerMove(clientX, clientY) {
  if (gState.phase !== 'playing') return;
  if (gState.inputMode === 'touch' || gState.mouthOpen) {
    gState.mouthX = clientX;
    gState.mouthY = clientY;
  }
}

function handlePointerUp() {
  if (gState.phase !== 'playing') return;
  if (gState.mouthOpen) {
    setMouthState(false);
  }
}

gc.addEventListener('mousedown', e => handlePointerDown(e.clientX, e.clientY));
window.addEventListener('mousemove', e => handlePointerMove(e.clientX, e.clientY));
window.addEventListener('mouseup', () => handlePointerUp());

gc.addEventListener('touchstart', e => {
  if (e.touches.length > 0) {
    handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
  }
}, { passive: true });

window.addEventListener('touchmove', e => {
  if (e.touches.length > 0) {
    handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
  }
}, { passive: true });

window.addEventListener('touchend', () => handlePointerUp());

// Keyboard Spacebar support for quick testing on PC/Laptop
window.addEventListener('keydown', e => {
  if (e.code === 'Space' && gState.phase === 'playing' && !gState.mouthOpen) {
    setMouthState(true);
  }
});
window.addEventListener('keyup', e => {
  if (e.code === 'Space' && gState.phase === 'playing' && gState.mouthOpen) {
    setMouthState(false);
  }
});

// ============================================================================
// 5. CATCH / EAT MECHANIC
// ============================================================================
function tryEat() {
  if (gState.entities.length === 0) return;
  const catchRadius = 78;

  gState.entities = gState.entities.filter(e => {
    if (e.eaten) return false;
    const dx = e.x - gState.mouthX;
    const dy = e.y - gState.mouthY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < catchRadius + (e.size / 2)) {
      handleEat(e);
      return false;
    }
    return true;
  });
}

// ============================================================================
// 6. ENTITY & PARTICLE SYSTEM
// ============================================================================
class FoodEntity {
  constructor(mission) {
    this.size = 52 + Math.random() * 18;
    this.x = 60 + Math.random() * Math.max(100, gc.width - 120);
    this.y = -this.size;

    const timeProgress = (60 - gState.timeLeft) / 60;
    const speedMult = 1 + (timeProgress * 1.35);

    this.vx = (Math.random() - 0.5) * 1.4 * speedMult;
    this.vy = (1.4 + Math.random() * 1.4) * speedMult;

    this.rotation = 0;
    this.rotSpeed = (Math.random() - 0.5) * 0.05;
    this.alpha = 1;
    this.eaten = false;

    // Distribusi seimbang: 45% Target Misi, 30% Pangan Non-Target, 25% Junk Food
    const roll = Math.random();
    if (roll < 0.25) {
      this.emoji = JUNK[Math.floor(Math.random() * JUNK.length)];
      this.isTarget = false;
      this.isJunk = true;
    } else if (roll < 0.70) {
      this.emoji = mission.targets[Math.floor(Math.random() * mission.targets.length)];
      this.isTarget = true;
      this.isJunk = false;
    } else {
      const nonTargets = ALL_FOOD.filter(f => !mission.targets.includes(f));
      this.emoji = nonTargets[Math.floor(Math.random() * nonTargets.length)];
      this.isTarget = false;
      this.isJunk = false;
    }
    this.glow = this.isTarget ? mission.color : (this.isJunk ? '#e74c3c' : 'transparent');
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.rotation += this.rotSpeed;
    if (this.x < 35) { this.x = 35; this.vx *= -1; }
    if (this.x > gc.width - 35) { this.x = gc.width - 35; this.vx *= -1; }
    return this.y < gc.height + 100 && this.alpha > 0.01;
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    if (this.isTarget) {
      ctx.shadowColor = this.glow;
      ctx.shadowBlur = 22;
    } else if (this.isJunk) {
      ctx.shadowColor = '#ff3333';
      ctx.shadowBlur = 16;
    }
    ctx.font = `${this.size}px serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.emoji, 0, 0);

    if (this.isTarget) {
      ctx.beginPath();
      ctx.arc(0, 0, this.size * 0.68, 0, Math.PI * 2);
      ctx.strokeStyle = this.glow + '99';
      ctx.lineWidth = 3;
      ctx.stroke();
    } else if (this.isJunk) {
      ctx.beginPath();
      ctx.arc(0, 0, this.size * 0.65, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(231, 76, 60, 0.55)';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    ctx.restore();
  }
}

class Particle {
  constructor(x, y, color, emoji = '') {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 13;
    this.vy = (Math.random() - 1) * 12;
    this.life = 1;
    this.decay = 0.02 + Math.random() * 0.02;
    this.color = color;
    this.size = Math.random() * 6 + 2;
    this.emoji = emoji;
    this.emojiSize = Math.random() * 18 + 14;
  }
  update() {
    this.x += this.vx;
    this.vy += 0.38;
    this.y += this.vy;
    this.life -= this.decay;
    return this.life > 0;
  }
  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.life);
    if (this.emoji) {
      ctx.font = `${this.emojiSize}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(this.emoji, this.x, this.y);
    } else {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

// ============================================================================
// 7. EAT FEEDBACK & VISUAL EFFECTS
// ============================================================================
function handleEat(e) {
  const cx = gState.mouthX;
  const cy = gState.mouthY;

  if (e.isJunk) {
    SFX.racun();
    loseLife();
    spawnParticles(cx, cy, '#e74c3c', 12, '💥');
    flash('#e74c3c');
    gState.combo = 0;
    showMissionFlash('💀 Junk Food! -1 Nyawa', '#e74c3c');
  } else if (e.isTarget) {
    gState.combo++;
    const bonus = gState.combo > 1 ? gState.combo * 5 : 0;
    const pts = 20 + bonus;
    gState.score += pts;

    SFX.benar();
    if (gState.combo > 1) {
      SFX.combo();
      showCombo(gState.combo);
    }

    spawnParticles(cx, cy, '#2ecc71', 14, '⭐');
    flash('#2ecc71');
    showMissionFlash(`+${pts} Gizi Lokal! 😋`, '#2ecc71');
    updateHUD();
  } else {
    gState.combo = 0;
    SFX.salah();
    loseLife();
    spawnParticles(cx, cy, '#e67e22', 10, '❌');
    flash('#e67e22');
    showMissionFlash('❌ Bukan Target Misi! -1 Nyawa', '#e67e22');
  }
}

function loseLife() {
  gState.lives--;
  updateHUD();
  shakeScreen();
  if (gState.lives <= 0) endGame('lose');
}

function spawnParticles(x, y, color, n, emoji = '') {
  for (let i = 0; i < n; i++) {
    gState.particles.push(new Particle(x, y, color, i < 3 ? emoji : ''));
  }
}

function flash(color) {
  const el = document.getElementById('flash');
  el.style.background = color;
  el.style.opacity = '0.32';
  setTimeout(() => { el.style.opacity = '0'; }, 140);
}

let shakeTimeout = 0;
function shakeScreen() {
  const w = document.getElementById('game-wrapper');
  w.style.transform = 'translateX(-10px)';
  clearTimeout(shakeTimeout);
  shakeTimeout = setTimeout(() => { w.style.transform = ''; }, 130);
  setTimeout(() => { w.style.transform = 'translateX(8px)'; }, 65);
}

let comboTimeout = 0;
function showCombo(n) {
  const el = document.getElementById('combo-banner');
  const labels = ['', '', 'DOUBLE GIZI!', 'TRIPLE GIZI!', 'QUAD GIZI!', 'PENTA GIZI!', 'ULTRA NUSANTARA!', 'GENERASI EMAS!'];
  el.textContent = labels[n] || `×${n} COMBO EMAS!`;
  el.classList.add('show');
  clearTimeout(comboTimeout);
  comboTimeout = setTimeout(() => el.classList.remove('show'), 900);
}

let mfTimeout = 0;
function showMissionFlash(text, color) {
  const el = document.getElementById('mission-flash');
  el.textContent = text;
  el.style.color = color;
  el.style.transition = 'none';
  el.style.opacity = '1';
  el.style.transform = 'translate(-50%, -50%) scale(1)';
  clearTimeout(mfTimeout);
  mfTimeout = setTimeout(() => {
    el.style.transition = 'opacity 0.38s, transform 0.38s';
    el.style.opacity = '0';
    el.style.transform = 'translate(-50%, -62%) scale(0.82)';
  }, 680);
}

// ============================================================================
// 8. MAIN GAME LOOP
// ============================================================================
function gameLoop() {
  gx.clearRect(0, 0, gc.width, gc.height);

  if (gState.phase === 'playing') {
    gState.entities = gState.entities.filter(e => {
      const alive = e.update();
      if (alive) e.draw(gx);
      return alive;
    });

    gState.particles = gState.particles.filter(p => {
      const alive = p.update();
      if (alive) p.draw(gx);
      return alive;
    });

    // Visual Indikator Penangkap Mulut / Bakul Gizi
    gx.save();
    gx.beginPath();
    const radius = gState.mouthOpen ? 76 : 48;
    gx.arc(gState.mouthX, gState.mouthY, radius, 0, Math.PI * 2);
    if (gState.mouthOpen) {
      gx.fillStyle = 'rgba(46, 204, 113, 0.24)';
      gx.strokeStyle = '#2ecc71';
      gx.lineWidth = 4;
    } else {
      gx.fillStyle = 'rgba(241, 196, 15, 0.16)';
      gx.strokeStyle = 'rgba(241, 196, 15, 0.75)';
      gx.lineWidth = 2.5;
    }
    gx.fill();
    gx.stroke();

    // Ikon ekspresi di tengah lingkaran penangkap
    gx.font = '26px serif';
    gx.textAlign = 'center';
    gx.textBaseline = 'middle';
    gx.fillText(gState.mouthOpen ? '😮' : '😋', gState.mouthX, gState.mouthY);
    gx.restore();
  }

  gState.animId = requestAnimationFrame(gameLoop);
}

// ============================================================================
// 9. SCREEN & MISSION FLOW MANAGEMENT
// ============================================================================
function buildMissionGrid() {
  const grid = document.getElementById('mission-select-grid');
  grid.innerHTML = '';
  MISSIONS.forEach(m => {
    const best = gState.highScores[m.id] || 0;
    const card = document.createElement('div');
    card.className = 'mission-card';
    card.innerHTML = `
      ${best > 0 ? `<div class="mc-best">🏆 ${best}</div>` : ''}
      <div class="mc-emoji">${m.emoji}</div>
      <div class="mc-title">${m.title}</div>
      <div class="mc-desc">${m.nutrient}</div>
      <div class="mc-region">📍 ${m.region}</div>
    `;
    card.addEventListener('click', () => selectMission(m));
    grid.appendChild(card);
  });
}

function buildPustakaGrid() {
  const grid = document.getElementById('pustaka-grid');
  grid.innerHTML = '';
  PUSTAKA_ITEMS.forEach(item => {
    const div = document.createElement('div');
    div.className = 'pustaka-item';
    div.innerHTML = `
      <h4>${item.title}</h4>
      <div class="p-origin">📍 ${item.origin}</div>
      <p>${item.desc}</p>
    `;
    grid.appendChild(div);
  });
}
buildPustakaGrid();

let prevScreenBeforePustaka = 'screen-intro';
function openPustaka() {
  ensureAudioCtx();
  const visible = Object.values(SCREENS).find(
    sid => document.getElementById(sid).style.display !== 'none'
  );
  if (visible && visible !== 'screen-pustaka') {
    prevScreenBeforePustaka = visible;
  }
  showScreen('screen-pustaka');
}

function closePustaka() {
  showScreen(prevScreenBeforePustaka || 'screen-intro');
}

function selectMission(m) {
  ensureAudioCtx();
  gState.mission = m;
  document.getElementById('mission-target-emoji').textContent = m.emoji;
  document.getElementById('mission-title').textContent = m.title;
  document.getElementById('mission-desc').innerHTML = `
    <strong>Target Pangan Lokal:</strong><br>
    <span style="font-size:13px;line-height:1.6">${m.labelTarget}</span>
  `;
  startCountdown();
}

function startCountdown() {
  showScreen('screen-countdown');
  let n = 3;
  const numEl = document.getElementById('countdown-num');
  const lblEl = document.getElementById('countdown-label');

  lblEl.textContent = gState.mission.title + ' – Siap?';
  numEl.textContent = n;

  stopBGM();
  SFX.tick();

  const iv = setInterval(() => {
    n--;
    if (n > 0) {
      numEl.textContent = n;
      SFX.tick();
    } else if (n === 0) {
      numEl.textContent = '😮';
      lblEl.textContent = gState.inputMode === 'camera'
        ? 'BUKA & TUTUP MULUT UNTUK MAKAN!'
        : 'TAHAN & LEPAS JARI UNTUK MAKAN!';
      SFX.go();
    } else {
      clearInterval(iv);
      startPlaying();
    }
  }, 950);
}

function startPlaying() {
  clearInterval(gState.timerInterval);
  clearInterval(gState.spawnInterval);
  cancelAnimationFrame(gState.animId);

  gState.score = 0;
  gState.lives = 3;
  gState.timeLeft = 60;
  gState.combo = 0;
  gState.entities = [];
  gState.particles = [];
  gState.phase = 'playing';

  showScreen(null);
  updateHUD();
  updateModeUI();
  startBGM('game');

  gState.spawnInterval = setInterval(() => {
    if (gState.phase !== 'playing') return;
    const timeProgress = (60 - gState.timeLeft) / 60;
    const rate = 1 + Math.floor(timeProgress * 3);

    for (let i = 0; i < rate; i++) {
      setTimeout(() => {
        if (gState.phase === 'playing') {
          gState.entities.push(new FoodEntity(gState.mission));
        }
      }, i * 280);
    }

    const burstChance = timeProgress * 0.45;
    if (burstChance > 0 && Math.random() < burstChance) {
      const burstCount = 2 + Math.floor(timeProgress * 2);
      for (let j = 0; j < burstCount; j++) {
        let food = new FoodEntity(gState.mission);
        food.emoji = gState.mission.targets[Math.floor(Math.random() * gState.mission.targets.length)];
        food.isTarget = true;
        food.isJunk = false;
        food.glow = gState.mission.color;
        gState.entities.push(food);
      }
    }
  }, 1000);

  gState.timerInterval = setInterval(() => {
    if (gState.phase !== 'playing') return;
    gState.timeLeft--;
    updateHUD();
    if (gState.timeLeft <= 10 && gState.timeLeft > 0) SFX.tick();
    if (gState.timeLeft <= 0) endGame('time');
  }, 1000);

  gameLoop();
}

function endGame(reason) {
  gState.phase = 'results';
  stopBGM();
  clearInterval(gState.timerInterval);
  clearInterval(gState.spawnInterval);

  const s = gState.score;
  if (gState.mission) {
    saveHighScore(gState.mission.id, s);
  }

  let grade, title, desc;
  if (reason === 'lose') {
    grade = 'F';
    title = '💀 Misi Belum Berhasil!';
    desc = 'Terlalu banyak mengonsumsi Junk Food atau salah memilih pangan. Yuk pelajari lagi pangan lokal kita!';
    SFX.gameover();
  } else {
    SFX.win();
    if (s >= 500) {
      grade = 'S';
      title = '🏆 DUTA GIZI INDONESIA EMAS!';
      desc = 'Luar biasa! Kamu menguasai kearifan pangan lokal Nusantara dengan sempurna!';
    } else if (s >= 350) {
      grade = 'A';
      title = '🎉 PAHLAWAN PANGAN LOKAL!';
      desc = 'Sangat hebat! Asupan nutrisi lokalmu siap menyongsong Indonesia Emas 2045!';
    } else if (s >= 200) {
      grade = 'B';
      title = '👍 GENERASI SEHAT!';
      desc = 'Bagus! Terus tingkatkan konsumsi pangan segar Nusantara setiap hari.';
    } else if (s >= 80) {
      grade = 'C';
      title = '😅 CUKUP BAIK';
      desc = 'Tetap semangat! Lebih teliti lagi memilih target nutrisi lokalmu.';
    } else {
      grade = 'D';
      title = '😬 PERLU LATIHAN';
      desc = 'Yuk kenali lagi kandungan gizi pangan lokal di menu Pustaka Pangan!';
    }
  }

  document.getElementById('results-title').textContent = title;
  const gradeEl = document.getElementById('results-grade');
  gradeEl.textContent = grade;
  gradeEl.className = 'grade ' + grade;
  document.getElementById('results-desc').innerHTML = `
    ${desc}<br><br>
    <em style="color:#f1c40f;font-size:14px">💡 Kearifan Lokal (${gState.mission.region}): ${gState.mission.fact}</em>
  `;
  const best = gState.highScores[gState.mission.id] || s;
  document.getElementById('results-score').textContent = `Skor Akhir: ${s} Poin (Rekor Terbaik: ${best})`;
  buildMissionGrid();
  setTimeout(() => showScreen('results-screen'), 350);
}

function replayMission() {
  if (gState.mission) selectMission(gState.mission);
}

function updateHUD() {
  document.getElementById('hud-score').textContent = 'Skor: ' + gState.score;
  let hearts = '';
  for (let i = 0; i < gState.lives; i++) hearts += '❤️';
  for (let i = gState.lives; i < 3; i++) hearts += '🖤';
  document.getElementById('hud-lives').textContent = hearts;
  const m = Math.floor(gState.timeLeft / 60);
  const s = gState.timeLeft % 60;
  document.getElementById('hud-timer').textContent = `⏱ ${m}:${s < 10 ? '0' : ''}${s}`;
}

const SCREENS = {
  intro: 'screen-intro',
  cameraCheck: 'screen-camera-check',
  mission: 'screen-mission',
  pustaka: 'screen-pustaka',
  countdown: 'screen-countdown',
  results: 'results-screen'
};

function showScreen(id) {
  Object.values(SCREENS).forEach(sid => {
    const el = document.getElementById(sid);
    if (el) el.style.display = 'none';
  });
  if (id) {
    const target = document.getElementById(id);
    if (target) target.style.display = 'flex';
  }
}

function dismissPortraitWarn() {
  document.getElementById('portrait-warn').classList.add('dismissed');
}

function toggleFullScreen() {
  const btn = document.getElementById('btn-fullscreen');
  if (!document.fullscreenElement) {
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().then(() => {
        btn.textContent = '✖ Keluar Fullscreen';
      }).catch(() => {});
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen().then(() => {
        btn.textContent = '🔲 Fullscreen';
      }).catch(() => {});
    }
  }
}

window.onload = () => {
  resizeCanvas();
  showScreen('screen-intro');
};
