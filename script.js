// ======================================================
// Dữ liệu lời chúc sinh nhật Trần Thị Ninh (24/12/1999)
// ======================================================
const INITIAL_WISHES = [
  {
    id: 'w1',
    category: 'gentle',
    author: 'Gửi Trần Thị Ninh 🎂',
    text: 'Chúc mừng sinh nhật Trần Thị Ninh! Chúc cô gái sinh ngày 24/12/1999 bước sang tuổi mới luôn nhẹ nhàng, bình yên, sáng thức dậy với nụ cười rạng rỡ và tối ngủ ngon trong thật nhiều yêu thương.'
  },
  {
    id: 'w2',
    category: 'bright',
    author: 'Tuổi mới rực rỡ ✨',
    text: 'Chúc Ninh tuổi mới mọi dự định đều hanh thông, công việc thuận lợi, tài lộc gõ cửa, đi đến đâu cũng gặp người tử tế và những điều may mắn nhất.'
  },
  {
    id: 'w3',
    category: 'cat',
    author: 'Từ hội mê mèo 🐾',
    text: 'Chúc Ninh một đời an yên như chú mèo nằm sưởi nắng chiều, lúc nào cũng đáng yêu, được chiều chuộng, và xung quanh luôn ngập tràn những cái ôm mềm mại như bộ lông mèo!'
  },
  {
    id: 'w4',
    category: 'poem',
    author: 'Bài thơ nhỏ 24/12 🌸',
    text: 'Đông về gió khẽ hát tên,\nChúc Ninh sinh nhật êm đềm niềm vui.\nTuổi mới rạng rỡ nụ cười,\nBình an, hạnh phúc, một đời an nhiên.'
  },
  {
    id: 'w5',
    category: 'gentle',
    author: 'Lời chúc Noel & Sinh nhật 🎄',
    text: 'Sinh đúng đêm Giáng Sinh 24/12 thật đặc biệt! Chúc Ninh luôn là món quà ấm áp nhất của gia đình và những người yêu thương em, trái tim luôn ấm áp giữa mùa đông.'
  },
  {
    id: 'w6',
    category: 'cat',
    author: 'Boss Mèo gửi Sen Ninh 🐱',
    text: 'Meo meo! Chúc mừng sinh nhật cô chủ Trần Thị Ninh! Mong cô chủ luôn khỏe mạnh, thật nhiều niềm vui và không bao giờ thiếu tiền mua pate cho tụi mình nhé!'
  },
  {
    id: 'w7',
    category: 'bright',
    author: 'Nắng sớm 🌼',
    text: 'Chúc Ninh mãi giữ được ánh mắt trong veo, tâm hồn tự do và bản lĩnh vững vàng để biến mọi ước mơ của tuổi trẻ thành hiện thực.'
  },
  {
    id: 'w8',
    category: 'poem',
    author: 'Thơ tặng cô gái tháng 12 🌷',
    text: 'Hai mươi bốn tháng mười hai,\nTrời se lạnh, nắng khẽ cài trên mi.\nChúc Ninh chẳng vướng sầu bi,\nMỗi ngày đều có điều gì đáng yêu.'
  }
];

const CAT_PROFILES = [
  { name: 'Mochi', fur: '#ffffff', ear: '#ffb5a7', stripe: '#e5e5e5', bow: '#ff5c8a' },
  { name: 'Quýt', fur: '#ffd6a5', ear: '#ff9f1c', stripe: '#e76f51', bow: '#4cc9f0' },
  { name: 'Tam Thể', fur: '#fff8f0', ear: '#f4a261', stripe: '#3d405b', bow: '#ff758f' },
  { name: 'Mun', fur: '#3c3744', ear: '#ff8fa3', stripe: '#242029', bow: '#ffd166' },
  { name: 'Xám Tro', fur: '#cbd5e1', ear: '#ffa69e', stripe: '#94a3b8', bow: '#a855f7' },
  { name: 'Trà Sữa', fur: '#f3d5b5', ear: '#e6ccb2', stripe: '#b08968', bow: '#52b788' }
];

const CAT_MEOW_WISHES = [
  'Meo~ Chúc chị Ninh 24/12 thật nhiều quà và nụ cười nhé! 💕',
  'Grừ grừ... Em đang sưởi nắng chúc Ninh tuổi mới bình an nè!',
  'Meo meo! Ninh ơi, hôm nay là ngày đặc biệt của chị đó, hãy thật hạnh phúc nha!',
  'Chúc Trần Thị Ninh luôn xinh đẹp, rạng ngời và được yêu thương hết mực! 🐾',
  'Meo~ Chị vuốt ve thích quá! Tặng chị một cái ôm ấm áp mùa đông nè 🌸',
  'Chúc Ninh tuổi mới tiền đầy túi, tim đầy tình, nhà đầy mèo ngoan! 🐟'
];

// ======================================================
// Audio Synthesizer (Meow & Celebration Chimes)
// ======================================================
let soundEnabled = false;
let audioCtx = null;

function ensureAudioContext() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playMeowSound() {
  if (!soundEnabled) return;
  ensureAudioContext();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(840, now + 0.11);
  osc.frequency.exponentialRampToValueAtTime(430, now + 0.34);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.14, now + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.37);
}

function playBirthdayChime() {
  if (!soundEnabled) return;
  ensureAudioContext();
  if (!audioCtx) return;

  // Happy Birthday opening notes (C4 C4 D4 C4 F4 E4)
  const notes = [261.63, 261.63, 293.66, 261.63, 349.23, 329.63];
  const durations = [0.22, 0.22, 0.38, 0.38, 0.38, 0.6];
  let offset = audioCtx.currentTime + 0.02;

  notes.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, offset);
    gain.gain.setValueAtTime(0.001, offset);
    gain.gain.exponentialRampToValueAtTime(0.12, offset + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, offset + durations[idx]);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(offset);
    osc.stop(offset + durations[idx] + 0.02);
    offset += durations[idx];
  });
}

// ======================================================
// Confetti Canvas Engine
// ======================================================
const confettiCanvas = document.getElementById('confetti-canvas');
const confettiCtx = confettiCanvas.getContext('2d');
let confettiParticles = [];
let confettiAnimId = null;

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeConfetti);
resizeConfetti();

function launchConfetti(count = 90) {
  const colors = ['#ff5c8a', '#ffd166', '#ff9e6d', '#74c69d', '#a855f7', '#4cc9f0'];
  for (let i = 0; i < count; i++) {
    confettiParticles.push({
      x: Math.random() * confettiCanvas.width,
      y: -12 - Math.random() * 60,
      w: 7 + Math.random() * 6,
      h: 10 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 4.5,
      vy: 2.5 + Math.random() * 4.5,
      rot: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    });
  }
  if (!confettiAnimId) {
    animateConfetti();
  }
}

function animateConfetti() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiParticles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.06;
    p.rot += p.vRot;
    if (p.y > confettiCanvas.height * 0.85) {
      p.alpha -= 0.02;
    }

    confettiCtx.save();
    confettiCtx.globalAlpha = Math.max(0, p.alpha);
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate((p.rot * Math.PI) / 180);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    confettiCtx.restore();
  });

  confettiParticles = confettiParticles.filter(
    (p) => p.alpha > 0 && p.y < confettiCanvas.height + 30
  );

  if (confettiParticles.length > 0) {
    confettiAnimId = requestAnimationFrame(animateConfetti);
  } else {
    confettiAnimId = null;
  }
}

// ======================================================
// Dynamic Birthday Badge (24/12/1999)
// ======================================================
function updateBirthdayBadge() {
  const badge = document.getElementById('birthday-status-badge');
  const now = new Date();
  const birthYear = 1999;
  let targetYear = now.getFullYear();
  let birthdayThisYear = new Date(targetYear, 11, 24); // Month 11 = December

  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (todayMidnight > birthdayThisYear) {
    targetYear += 1;
    birthdayThisYear = new Date(targetYear, 11, 24);
  }

  const diffDays = Math.round((birthdayThisYear - todayMidnight) / (1000 * 60 * 60 * 24));
  const turningAge = targetYear - birthYear;

  if (diffDays === 0) {
    badge.textContent = `🎉 Hôm nay là sinh nhật tuổi ${turningAge} của Trần Thị Ninh!`;
    launchConfetti(110);
  } else if (diffDays <= 14) {
    badge.textContent = `🎂 Còn ${diffDays} ngày nữa là sinh nhật tuổi ${turningAge} của Ninh (24/12)`;
  } else {
    badge.textContent = `🎂 Mừng sinh nhật Trần Thị Ninh • 24/12/1999`;
  }
}

// ======================================================
// Interactive Birthday Candles
// ======================================================
function initCandles() {
  const candles = document.querySelectorAll('.candle');
  const hint = document.getElementById('cake-hint');

  candles.forEach((candle) => {
    candle.addEventListener('click', () => {
      candle.classList.toggle('lit');
      const remaining = document.querySelectorAll('.candle.lit').length;
      if (remaining === 0) {
        hint.textContent = '🌟 Điều ước của Ninh đã bay lên bầu trời! Bấm vào nến nếu muốn thắp lại nhé!';
        launchConfetti(120);
        playBirthdayChime();
      } else {
        hint.textContent = `✨ Còn ${remaining} ngọn nến đang cháy — chạm để thổi nến nhé!`;
      }
    });
  });
}

// ======================================================
// Wishes Section (Right Column)
// ======================================================
const STORAGE_WISHES_KEY = 'ninh_birthday_custom_wishes_v1';
const STORAGE_LIKES_KEY = 'ninh_birthday_liked_wishes_v1';

let customWishes = JSON.parse(localStorage.getItem(STORAGE_WISHES_KEY) || '[]');
let likedWishIds = new Set(JSON.parse(localStorage.getItem(STORAGE_LIKES_KEY) || '[]'));
let currentCategory = 'all';
let selectedWishId = INITIAL_WISHES[0].id;

function getAllWishes() {
  return [...customWishes, ...INITIAL_WISHES];
}

function getFilteredWishes() {
  const all = getAllWishes();
  if (currentCategory === 'all') return all;
  return all.filter((w) => w.category === currentCategory);
}

function renderFeaturedWish() {
  const all = getAllWishes();
  const wish = all.find((w) => w.id === selectedWishId) || all[0];
  if (!wish) return;
  selectedWishId = wish.id;

  const textEl = document.getElementById('featured-wish-text');
  const authorEl = document.getElementById('featured-wish-author');
  const heartBtn = document.getElementById('heart-wish-btn');

  textEl.innerHTML = wish.text.replace(/\n/g, '<br />');
  authorEl.textContent = `— ${wish.author}`;

  const isLiked = likedWishIds.has(wish.id);
  heartBtn.classList.toggle('liked', isLiked);
  heartBtn.textContent = isLiked ? '❤️ Đã thích' : '🤍 Yêu thích';
}

function renderWishesList() {
  const listEl = document.getElementById('wishes-list');
  const filtered = getFilteredWishes();
  listEl.innerHTML = '';

  filtered.forEach((wish) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `wish-item-card${wish.id === selectedWishId ? ' selected' : ''}`;

    const snippet = document.createElement('p');
    snippet.className = 'wish-item-snippet';
    snippet.textContent = wish.text.replace(/\n/g, ' ');

    const meta = document.createElement('div');
    meta.className = 'wish-item-meta';
    const authorSpan = document.createElement('span');
    authorSpan.textContent = wish.author;
    const likeSpan = document.createElement('span');
    likeSpan.textContent = likedWishIds.has(wish.id) ? '❤️' : '💌';

    meta.append(authorSpan, likeSpan);
    btn.append(snippet, meta);

    btn.addEventListener('click', () => {
      selectedWishId = wish.id;
      renderFeaturedWish();
      renderWishesList();
    });

    listEl.appendChild(btn);
  });
}

function initWishesSection() {
  const filterBtns = document.querySelectorAll('.filter-chip');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.category;
      const filtered = getFilteredWishes();
      if (filtered.length > 0 && !filtered.some((w) => w.id === selectedWishId)) {
        selectedWishId = filtered[0].id;
      }
      renderFeaturedWish();
      renderWishesList();
    });
  });

  document.getElementById('random-wish-btn').addEventListener('click', () => {
    const pool = getFilteredWishes();
    if (pool.length <= 1) return;
    const candidates = pool.filter((w) => w.id !== selectedWishId);
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    selectedWishId = pick.id;
    renderFeaturedWish();
    renderWishesList();
  });

  document.getElementById('heart-wish-btn').addEventListener('click', () => {
    if (likedWishIds.has(selectedWishId)) {
      likedWishIds.delete(selectedWishId);
    } else {
      likedWishIds.add(selectedWishId);
      launchConfetti(28);
    }
    localStorage.setItem(STORAGE_LIKES_KEY, JSON.stringify([...likedWishIds]));
    renderFeaturedWish();
    renderWishesList();
  });

  document.getElementById('custom-wish-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const senderInput = document.getElementById('wish-sender-input');
    const textInput = document.getElementById('wish-text-input');
    const sender = senderInput.value.trim();
    const text = textInput.value.trim();
    if (!sender || !text) return;

    const newWish = {
      id: `custom-${Date.now()}`,
      category: 'gentle',
      author: `${sender} 💌`,
      text
    };
    customWishes.unshift(newWish);
    localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(customWishes));

    selectedWishId = newWish.id;
    currentCategory = 'all';
    document.querySelectorAll('.filter-chip').forEach((b) => {
      b.classList.toggle('active', b.dataset.category === 'all');
    });

    senderInput.value = '';
    textInput.value = '';
    renderFeaturedWish();
    renderWishesList();
    launchConfetti(45);
  });

  renderFeaturedWish();
  renderWishesList();
}

// ======================================================
// Interactive Cat Garden (Khu Vườn Mèo)
// ======================================================
const gardenOverlay = document.getElementById('cat-garden-view');
const gardenEntities = document.getElementById('garden-entities');
const happinessEl = document.getElementById('garden-happiness');

let gardenInitialized = false;
let petCount = 0;
let catWanderInterval = null;
let gardenCats = [];

function createCatSVG(profile) {
  return `
    <svg viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="60" cy="98" rx="34" ry="8" fill="rgba(0,0,0,0.12)" />
      <path d="M84 82 C106 80, 110 55, 96 50" fill="none" stroke="${profile.stripe}" stroke-width="8" stroke-linecap="round" />
      <ellipse cx="60" cy="76" rx="26" ry="21" fill="${profile.fur}" />
      <circle cx="60" cy="48" r="24" fill="${profile.fur}" />
      <polygon points="39,34 34,12 52,26" fill="${profile.fur}" />
      <polygon points="40,31 37,17 49,26" fill="${profile.ear}" />
      <polygon points="81,34 86,12 68,26" fill="${profile.fur}" />
      <polygon points="80,31 83,17 71,26" fill="${profile.ear}" />
      <path d="M55 26 L55 32 M60 25 L60 33 M65 26 L65 32" stroke="${profile.stripe}" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="50" cy="48" r="3.6" fill="#2b2d42" />
      <circle cx="51" cy="46.8" r="1.2" fill="#ffffff" />
      <circle cx="70" cy="48" r="3.6" fill="#2b2d42" />
      <circle cx="71" cy="46.8" r="1.2" fill="#ffffff" />
      <ellipse cx="42" cy="54" rx="4" ry="2.2" fill="#ff8fa3" opacity="0.65" />
      <ellipse cx="78" cy="54" rx="4" ry="2.2" fill="#ff8fa3" opacity="0.65" />
      <polygon points="57,52 63,52 60,55.5" fill="#ff758f" />
      <path d="M55 57 Q57.5 60 60 56.5 Q62.5 60 65 57" fill="none" stroke="#4a3728" stroke-width="1.8" stroke-linecap="round" />
      <path d="M44 65 Q60 72 76 65" fill="none" stroke="${profile.bow}" stroke-width="4" stroke-linecap="round" />
      <circle cx="60" cy="70" r="3.8" fill="#ffd166" />
    </svg>
  `;
}

function updateHappinessLabel() {
  const joy = Math.min(999, 100 + petCount * 5);
  happinessEl.textContent = `💕 Độ vui vẻ: ${joy}% • Đã vuốt ve: ${petCount} lần`;
}

function spawnHeartAt(xPercent, yPercent, emoji = '💕') {
  const heart = document.createElement('span');
  heart.className = 'floating-heart';
  heart.textContent = emoji;
  heart.style.left = `${xPercent}%`;
  heart.style.top = `${yPercent}%`;
  gardenEntities.appendChild(heart);
  setTimeout(() => heart.remove(), 1200);
}

function showCatBubble(catEl, text) {
  const existing = catEl.querySelector('.cat-speech-bubble');
  if (existing) existing.remove();

  const bubble = document.createElement('div');
  bubble.className = 'cat-speech-bubble';
  bubble.textContent = text;
  catEl.appendChild(bubble);

  setTimeout(() => {
    if (bubble.parentNode === catEl) {
      bubble.remove();
    }
  }, 3200);
}

function spawnGardenCat(profile, customName = null) {
  const catWrapper = document.createElement('div');
  catWrapper.className = 'garden-cat';

  const left = 10 + Math.random() * 75;
  const top = 20 + Math.random() * 54;
  catWrapper.style.left = `${left}%`;
  catWrapper.style.top = `${top}%`;

  catWrapper.innerHTML = createCatSVG(profile);
  const tag = document.createElement('span');
  tag.className = 'cat-name-tag';
  tag.textContent = customName || profile.name;
  catWrapper.appendChild(tag);

  catWrapper.addEventListener('click', () => {
    petCount += 1;
    updateHappinessLabel();
    playMeowSound();

    catWrapper.classList.remove('happy-bounce');
    void catWrapper.offsetWidth;
    catWrapper.classList.add('happy-bounce');

    const curLeft = parseFloat(catWrapper.style.left);
    const curTop = parseFloat(catWrapper.style.top);
    spawnHeartAt(curLeft + 4, curTop - 2, Math.random() > 0.4 ? '💕' : '✨');

    const msg = CAT_MEOW_WISHES[Math.floor(Math.random() * CAT_MEOW_WISHES.length)];
    showCatBubble(catWrapper, msg);
  });

  gardenEntities.appendChild(catWrapper);
  gardenCats.push(catWrapper);
  return catWrapper;
}

function populateGardenDecor() {
  const flowerEmojis = ['🌸', '🌼', '🌷', '🌺', '🍀'];
  for (let i = 0; i < 18; i++) {
    const fl = document.createElement('span');
    fl.className = 'garden-flower';
    fl.textContent = flowerEmojis[i % flowerEmojis.length];
    fl.style.left = `${4 + Math.random() * 90}%`;
    fl.style.top = `${12 + Math.random() * 78}%`;
    fl.style.animationDelay = `${(Math.random() * 2).toFixed(2)}s`;
    gardenEntities.appendChild(fl);
  }

  for (let i = 0; i < 3; i++) {
    const bf = document.createElement('span');
    bf.className = 'garden-butterfly';
    bf.textContent = '🦋';
    bf.style.left = `${20 + i * 25}%`;
    bf.style.top = `${18 + i * 16}%`;
    gardenEntities.appendChild(bf);

    setInterval(() => {
      bf.style.left = `${10 + Math.random() * 78}%`;
      bf.style.top = `${8 + Math.random() * 58}%`;
    }, 3400 + i * 500);
  }
}

function initGardenScene() {
  if (gardenInitialized) return;
  gardenInitialized = true;

  populateGardenDecor();
  CAT_PROFILES.forEach((profile) => spawnGardenCat(profile));

  // Gentle wandering loop
  catWanderInterval = setInterval(() => {
    if (!gardenOverlay.classList.contains('open')) return;
    gardenCats.forEach((catEl) => {
      if (Math.random() > 0.55) {
        const nextLeft = 8 + Math.random() * 78;
        const nextTop = 20 + Math.random() * 56;
        catEl.style.left = `${nextLeft}%`;
        catEl.style.top = `${nextTop}%`;
      }
    });
  }, 3200);
}

function gatherCatsTo(targetLeft, targetTop, message) {
  gardenCats.forEach((catEl, idx) => {
    const offsetL = Math.max(5, Math.min(84, targetLeft + (idx - 2.5) * 6));
    const offsetT = Math.max(20, Math.min(72, targetTop + (idx % 2 === 0 ? -4 : 5)));
    catEl.style.left = `${offsetL}%`;
    catEl.style.top = `${offsetT}%`;
    spawnHeartAt(offsetL + 3, offsetT - 2, '🐟');
    if (idx === 0) {
      setTimeout(() => showCatBubble(catEl, message), 600);
    }
  });
}

function initCatGardenControls() {
  const openBtn = document.getElementById('open-cat-garden-btn');
  const closeBtn = document.getElementById('close-cat-garden-btn');

  openBtn.addEventListener('click', () => {
    initGardenScene();
    gardenOverlay.classList.add('open');
    gardenOverlay.setAttribute('aria-hidden', 'false');
    playMeowSound();
    launchConfetti(40);
  });

  closeBtn.addEventListener('click', () => {
    gardenOverlay.classList.remove('open');
    gardenOverlay.setAttribute('aria-hidden', 'true');
  });

  document.getElementById('spawn-cat-btn').addEventListener('click', () => {
    const profile = CAT_PROFILES[Math.floor(Math.random() * CAT_PROFILES.length)];
    const nicknames = ['Bé Bơ', 'Sữa Chua', 'Mè Đen', 'Bánh Bao', 'Mít Ướt', 'Kẹo Bông'];
    const name = nicknames[Math.floor(Math.random() * nicknames.length)];
    const catEl = spawnGardenCat(profile, name);
    playMeowSound();
    showCatBubble(catEl, `Meo! ${name} đến mừng sinh nhật chị Ninh nè 🎂`);
  });

  const feedHandler = () => {
    playMeowSound();
    gatherCatsTo(22, 62, 'Ngon quá! Cảm ơn Ninh đã cho tụi mình ăn cá 🐟💕');
  };

  document.getElementById('feed-cats-btn').addEventListener('click', feedHandler);
  document.getElementById('food-bowl').addEventListener('click', feedHandler);

  document.getElementById('toss-yarn-btn').addEventListener('click', () => {
    const yarn = document.createElement('span');
    yarn.className = 'yarn-ball';
    yarn.textContent = '🧶';
    const startL = 15 + Math.random() * 65;
    const startT = 20 + Math.random() * 55;
    yarn.style.left = `${startL}%`;
    yarn.style.top = `${startT}%`;

    yarn.addEventListener('click', () => {
      const nextL = 10 + Math.random() * 75;
      const nextT = 16 + Math.random() * 62;
      yarn.style.left = `${nextL}%`;
      yarn.style.top = `${nextT}%`;
      yarn.style.transform = `rotate(${Math.floor(Math.random() * 360)}deg)`;
      gatherCatsTo(nextL, nextT, 'Bắt lấy cuộn len kìa! Meo meo 🧶✨');
    });

    gardenEntities.appendChild(yarn);
    gatherCatsTo(startL, startT, 'Có cuộn len mới! Bấm vào cuộn len để chơi cùng mèo nhé 🧶');
    setTimeout(() => yarn.remove(), 15000);
  });

  document.getElementById('garden-confetti-btn').addEventListener('click', () => {
    launchConfetti(110);
    playBirthdayChime();
    if (gardenCats[0]) {
      showCatBubble(gardenCats[0], 'Chúc mừng sinh nhật Trần Thị Ninh 24/12! 🎉🐾');
    }
  });
}

// ======================================================
// Topbar Controls
// ======================================================
function initTopbar() {
  const soundBtn = document.getElementById('sound-toggle');
  const soundIcon = document.getElementById('sound-icon');
  const soundLabel = document.getElementById('sound-label');

  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundBtn.setAttribute('aria-pressed', String(soundEnabled));
    soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
    soundLabel.textContent = soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt';
    if (soundEnabled) {
      playMeowSound();
    }
  });

  document.getElementById('celebrate-btn').addEventListener('click', () => {
    launchConfetti(110);
    playBirthdayChime();
  });
}

// ======================================================
// Boot
// ======================================================
document.addEventListener('DOMContentLoaded', () => {
  updateBirthdayBadge();
  initTopbar();
  initCandles();
  initWishesSection();
  initCatGardenControls();
});
