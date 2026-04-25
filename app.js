const PHASES = ['Morning', 'Challenge', 'Afternoon', 'Evening', 'Ceremony', 'Beach Hut'];

const EPISODES = [
  {
    title: 'First Impressions',
    bomb: 'Two islanders reveal they knew each other before the villa.',
    beats: {
      Morning: 'Arrival day. Everyone is pretending to be chill and emotionally available.',
      Afternoon: 'Speed dates begin at the day beds.',
      Evening: 'Welcome party starts. First sparks and first side-eyes.',
      Ceremony: 'First coupling speech night.',
      'Beach Hut': 'How did that first coupling make you feel?'
    }
  },
  {
    title: 'Heads Will Turn',
    bomb: 'Late bombshell steals an islander from a stable-looking couple.',
    beats: {
      Morning: 'Villa gossip after last night recoupling.',
      Afternoon: 'Winning couple receives a private date text.',
      Evening: 'A new bombshell enters in evening wear.',
      Ceremony: 'Stick or twist moment.',
      'Beach Hut': 'Do you trust your partner after tonight?'
    }
  },
  {
    title: 'The Truth Comes Out',
    bomb: 'A hidden kiss gets exposed by text during drinks.',
    beats: {
      Morning: 'Public vote quiz prep and paranoia.',
      Afternoon: 'Beachside confessions with close friends.',
      Evening: 'Truth game escalates quickly.',
      Ceremony: 'First dumping danger zone.',
      'Beach Hut': 'Who do you actually fancy right now?'
    }
  },
  {
    title: 'Casa Amor Begins',
    bomb: 'Casa Amor clips are sent to the main villa.',
    beats: {
      Morning: 'Villa is split. Suitcases everywhere.',
      Afternoon: 'New Casa bombshells make hard eye contact.',
      Evening: 'Dares game at Casa gets chaotic.',
      Ceremony: 'Loyal or exploratory recoupling looming.',
      'Beach Hut': 'Will you stay loyal in Casa Amor?'
    }
  },
  {
    title: 'The Reunion',
    bomb: 'Someone admits they kissed multiple people in Casa Amor.',
    beats: {
      Morning: 'Return from Casa. Silence at breakfast.',
      Afternoon: 'Private confrontations in the garden.',
      Evening: 'Apologies, tears, and gaslighting.',
      Ceremony: 'Major recoupling fallout.',
      'Beach Hut': 'Can betrayal be forgiven in this villa?'
    }
  },
  {
    title: 'Exes in the Villa',
    bomb: 'An ex reveals a secret about your current partner.',
    beats: {
      Morning: 'Two exes arrive with confidence and receipts.',
      Afternoon: 'Ex challenge stirs unresolved feelings.',
      Evening: 'The ex reveal drops at the firepit.',
      Ceremony: 'Ex pressure recoupling.',
      'Beach Hut': 'Do you trust your ex or your partner?'
    }
  },
  {
    title: 'Heartbreak Hotel',
    bomb: 'Hidden footage from Heartbreak Hotel leaks.',
    beats: {
      Morning: 'Bottom couples are sent to Heartbreak Hotel.',
      Afternoon: 'Secret dates with fresh islanders.',
      Evening: 'Return to villa with suspicious energy.',
      Ceremony: 'Biggest recoupling yet.',
      'Beach Hut': 'Start fresh or save the relationship?'
    }
  },
  {
    title: 'Family Day',
    bomb: 'A parent message calls out someone for being performative.',
    beats: {
      Morning: 'Video messages from family arrive.',
      Afternoon: 'Family feedback causes awkward tension.',
      Evening: 'Future talks happen around the firepit.',
      Ceremony: 'Commitment pressure recoupling.',
      'Beach Hut': 'Are you in love or in strategy mode?'
    }
  },
  {
    title: 'The Final Dates',
    bomb: 'A text reveals the presumed favorite couple is not leading.',
    beats: {
      Morning: 'Final date prep and outfit panic.',
      Afternoon: 'Grand dates outside the villa.',
      Evening: 'Last chance to switch partners.',
      Ceremony: 'Final recoupling before finale.',
      'Beach Hut': 'Who do you choose for the final?'
    }
  },
  {
    title: 'The Grand Finale',
    bomb: 'LOVE or MONEY envelope revealed.',
    beats: {
      Morning: 'Final speeches and dress rehearsal.',
      Afternoon: 'Public vote percentages are locked.',
      Evening: 'Live finale energy in the villa.',
      Ceremony: 'Winners announced.',
      'Beach Hut': 'Split or steal £50,000?'
    }
  }
];

const ZONES = [
  { name: 'Main Villa', x: 480, y: 250, r: 130, c: '#ff7ab6' },
  { name: 'Firepit', x: 170, y: 120, r: 72, c: '#ff6b6b' },
  { name: 'Pool', x: 760, y: 120, r: 95, c: '#3dd5f3' },
  { name: 'Garden', x: 190, y: 390, r: 90, c: '#63d471' },
  { name: 'Beach Hut', x: 800, y: 390, r: 84, c: '#feca57' },
  { name: 'Casa Amor', x: 480, y: 445, r: 84, c: '#c77dff' },
];

const CAST_DATA = [
  ['Strawberina', '🍓', '#ff3366', 'Drama Queen', 'validation'],
  ['Watermelina', '🍉', '#33cc66', 'Cool Girl', 'freedom'],
  ['Bananito', '🍌', '#ffdd00', 'Fan Favorite', 'belonging'],
  ['Pinapina', '🍍', '#ffaa00', 'Bombshell', 'fame'],
  ['Mangella', '🥭', '#ff7700', 'Messy Flirt', 'attention'],
  ['Kiwilo', '🥝', '#66cc33', 'Smooth Talker', 'control'],
  ['Cherrybom', '🍒', '#cc0033', 'Femme Fatale', 'revenge'],
  ['Peachy', '🍑', '#ffaa88', 'Sweetheart', 'love'],
  ['Dr. Grapely', '🍇', '#8844ff', 'Intellectual', 'truth'],
  ['Lemony', '🍋', '#ffee44', 'Sour but Loyal', 'security'],
  ['Coconutty', '🥥', '#8b6914', 'Wild Card', 'adventure'],
  ['Dragonfruita', '🐉', '#ff1493', 'Final Boss', 'chaos'],
];

const CHALLENGES = [
  {
    id: 'raunchy-race',
    title: 'Raunchy Race',
    instructions: 'Click/tap fast to collect hearts before timer ends.',
    duration: 12,
    target: 26,
  },
  {
    id: 'lie-detector',
    title: 'Lie Detector',
    instructions: 'Click only when indicator says TRUTH to score points.',
    duration: 10,
    target: 14,
  },
  {
    id: 'couple-quiz',
    title: 'Couple Quiz',
    instructions: 'Tap rhythm targets as they light up to impress the public.',
    duration: 11,
    target: 18,
  }
];

const state = {
  episode: 0,
  phase: 0,
  zone: 'Main Villa',
  loyalty: 50,
  influence: 50,
  public: 50,
  drama: 0,
  money: 0,
  coupledWith: 'Single',
  publicVote: 50,
  achievements: [],
  feed: ['Welcome to Fruit Love Island. Your journey starts now.'],
  prompt: 'Move with WASD/Arrows. Press E to chat.',
  scene: 'freeRoam',
  challenge: null,
  ceremonyMode: false,
};

const CAST = CAST_DATA.map(([name, emoji, color, archetype, desire], i) => ({
  id: i,
  name,
  emoji,
  color,
  archetype,
  desire,
  x: 120 + (i % 6) * 140,
  y: i < 6 ? 80 : 450,
  vx: 0,
  vy: 0,
  status: i < 6 ? 'active' : 'bombshell',
  attraction: 35 + Math.floor(Math.random() * 55),
  friendship: 30 + Math.floor(Math.random() * 60),
  trust: 30 + Math.floor(Math.random() * 60),
  resentment: Math.floor(Math.random() * 20),
  loyalty: 40 + Math.floor(Math.random() * 60),
}));

const choiceTemplates = [
  { type: 'flirt', text: 'Flirt hard and test chemistry 💕', fx: { drama: 45, loyalty: -8, public: -2, attraction: 16 } },
  { type: 'shade', text: 'Throw a savage one-liner 😈', fx: { drama: 90, influence: -4, resentment: 16 } },
  { type: 'support', text: 'De-escalate and support your friend 🤝', fx: { drama: -20, influence: 10, friendship: 12 } },
  { type: 'snake', text: 'Spread a strategic rumor 🐍', fx: { drama: 150, influence: -12, public: -5, resentment: 20 } },
  { type: 'loyal', text: 'Back your partner publicly 🫶', fx: { drama: -10, loyalty: 15, trust: 14, public: 8 } },
  { type: 'risky', text: 'Recouple risk: switch to someone new 🔀', fx: { drama: 220, loyalty: -18, influence: 5, attraction: 20 } },
];

const el = {
  canvas: document.getElementById('gameCanvas'),
  prompt: document.getElementById('prompt'),
  phoneToast: document.getElementById('phoneToast'),
  episodeBadge: document.getElementById('episodeBadge'),
  phaseBadge: document.getElementById('phaseBadge'),
  zoneBadge: document.getElementById('zoneBadge'),
  fpsBadge: document.getElementById('fpsBadge'),
  sceneTitle: document.getElementById('sceneTitle'),
  narrator: document.getElementById('narrator'),
  choices: document.getElementById('choices'),
  cast: document.getElementById('cast'),
  feed: document.getElementById('feed'),
  loyalty: document.getElementById('loyalty'),
  influence: document.getElementById('influence'),
  public: document.getElementById('public'),
  drama: document.getElementById('drama'),
  loyaltyVal: document.getElementById('loyaltyVal'),
  influenceVal: document.getElementById('influenceVal'),
  publicVal: document.getElementById('publicVal'),
  dramaVal: document.getElementById('dramaVal'),
  dramaTier: document.getElementById('dramaTier'),
  mobileControls: document.getElementById('mobileControls'),
  joystick: document.getElementById('joystick'),
  stick: document.getElementById('stick'),
};

const ctx = el.canvas.getContext('2d');
const player = { x: 480, y: 280, r: 12, speed: 220, vx: 0, vy: 0, color: '#ffd166' };
const keys = {};
let last = performance.now();
let frameCount = 0;
let fpsTime = 0;
let nearestNpc = null;

const audio = {
  ctx: null,
  beep(freq = 660, dur = 0.11, type = 'triangle') {
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur);
  },
};

function clamp(v, min = 0, max = 100) { return Math.max(min, Math.min(max, v)); }
function rand(min, max) { return Math.random() * (max - min) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function activeCast() {
  const unlockCount = Math.min(12, 6 + state.episode);
  return CAST.slice(0, unlockCount);
}

function updateUI() {
  const ep = EPISODES[state.episode];
  const phaseName = PHASES[state.phase];
  const beat = ep.beats[phaseName] || 'The villa waits for your next move.';

  el.episodeBadge.textContent = `Episode ${state.episode + 1}/10 — ${ep.title}`;
  el.phaseBadge.textContent = phaseName;
  el.zoneBadge.textContent = state.zone;
  el.sceneTitle.textContent = `${phaseName} — ${ep.title}`;
  el.prompt.textContent = state.prompt;

  el.loyalty.value = state.loyalty;
  el.influence.value = state.influence;
  el.public.value = state.public;
  el.drama.value = state.drama;
  el.loyaltyVal.textContent = `${state.loyalty}`;
  el.influenceVal.textContent = `${state.influence}`;
  el.publicVal.textContent = `${state.public}`;
  el.dramaVal.textContent = `${state.drama}`;
  el.dramaTier.textContent = `Tier: ${dramaTier(state.drama)} · £${state.money}`;

  if (state.scene === 'freeRoam') {
    setNarrator(`Narrator: ${beat}`);
  }

  el.feed.innerHTML = '';
  state.feed.slice(0, 24).forEach((line) => {
    const li = document.createElement('li');
    li.textContent = line;
    el.feed.appendChild(li);
  });

  el.cast.innerHTML = '';
  activeCast().forEach((npc) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.borderLeftColor = npc.color;
    const tag = state.coupledWith === npc.name ? '❤️ Coupled' : npc.status;
    card.innerHTML = `<strong>${npc.emoji} ${npc.name}</strong>
      <small>${npc.archetype} · ${tag}</small>
      <small>attraction ${npc.attraction} · trust ${npc.trust}</small>
      <small>friendship ${npc.friendship} · resentment ${npc.resentment}</small>`;
    el.cast.appendChild(card);
  });

  renderChoices();
}

function renderChoices() {
  el.choices.innerHTML = '';
  const selected = nearestNpc || pick(activeCast());

  let list = choiceTemplates;
  if (state.scene === 'ceremony') {
    list = [
      { type: 'loyal', text: 'Stay loyal and save current couple 💍', fx: { loyalty: 10, public: 8, drama: -20 } },
      { type: 'risky', text: 'Recouple for chemistry shock 🔥', fx: { drama: 200, loyalty: -12, influence: 5, attraction: 18 } },
      { type: 'shade', text: 'Publicly call someone out 🎤', fx: { drama: 140, influence: -5, resentment: 14 } },
    ];
  }

  list.forEach((choice) => {
    const b = document.createElement('button');
    b.className = `choice ${choice.type}`;
    b.textContent = choice.text;
    b.onclick = () => applyChoice(choice, selected);
    el.choices.appendChild(b);
  });
}

function dramaTier(score) {
  if (score < 500) return 'Chill villa vibes';
  if (score < 1500) return 'Tension rising';
  if (score < 3000) return 'Toxic environment';
  if (score < 5000) return 'Absolute chaos';
  return 'Legendary status';
}

function award(name) {
  if (!state.achievements.includes(name)) {
    state.achievements.push(name);
    pushFeed(`🏅 Achievement unlocked: ${name}`);
  }
}

function applyChoice(choice, npc) {
  if (!npc) return;
  const fx = choice.fx;

  state.drama = clamp(state.drama + (fx.drama || 0), 0, 6000);
  state.loyalty = clamp(state.loyalty + (fx.loyalty || 0));
  state.influence = clamp(state.influence + (fx.influence || 0));
  state.public = clamp(state.public + (fx.public || 0));

  npc.attraction = clamp(npc.attraction + (fx.attraction || 0));
  npc.friendship = clamp(npc.friendship + (fx.friendship || 0));
  npc.trust = clamp(npc.trust + (fx.trust || 0));
  npc.resentment = clamp(npc.resentment + (fx.resentment || 0));

  if (choice.type === 'risky' || (choice.type === 'loyal' && state.coupledWith === 'Single')) {
    state.coupledWith = npc.name;
  }

  state.money = Math.min(50000, state.money + Math.max(0, Math.floor((fx.drama || 0) / 2)));

  const narration = {
    flirt: `${npc.name}'s head is officially turning. That's premium grafting.`,
    shade: `Savage delivery. Half the villa cheers, half starts plotting.`,
    support: `Unexpected maturity in this villa? Producers are confused.`,
    snake: `That's snakey and strategic. The group chat is exploding.`,
    loyal: `Loyal behavior in public view. Viewers love that arc.`,
    risky: `Recoupling tremor detected. This one will trend tonight.`,
  };

  setNarrator(`Narrator: ${narration[choice.type] || 'Big move.'}`);
  pushFeed(`${choice.type.toUpperCase()}: ${choice.text} (${npc.name} reacts).`);

  if (state.drama >= 3000) award('Chaos Architect');
  if (state.loyalty >= 80) award('Loyal Legend');
  if (state.public >= 80) award('Public Favorite');

  audio.beep(choice.type === 'snake' ? 240 : 740, 0.08, choice.type === 'snake' ? 'sawtooth' : 'triangle');
  maybeTriggerBomb();
  updateUI();
}

function maybeTriggerBomb() {
  const thresholds = [500, 1500, 3000, 5000];
  if (thresholds.includes(state.drama)) {
    textBomb(EPISODES[state.episode].bomb);
  }
}

function textBomb(message) {
  pushFeed(`📱 TEXT BOMB: ${message}`);
  setNarrator(`Narrator: I GOT A TEXT! ${message}`);
  el.phoneToast.classList.remove('hidden');
  audio.beep(980, 0.2, 'square');
  setTimeout(() => el.phoneToast.classList.add('hidden'), 1500);
}

function pushFeed(line) { state.feed.unshift(line); }
function setNarrator(text) { el.narrator.textContent = text; }

function worldUpdate(dt) {
  if (state.scene === 'challenge' || state.scene === 'finale') return;

  const speed = player.speed;
  player.vx = ((keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0)) * speed;
  player.vy = ((keys.ArrowDown || keys.s ? 1 : 0) - (keys.ArrowUp || keys.w ? 1 : 0)) * speed;

  player.x = clamp(player.x + player.vx * dt, 20, el.canvas.width - 20);
  player.y = clamp(player.y + player.vy * dt, 20, el.canvas.height - 20);

  activeCast().forEach((npc) => {
    if (Math.random() < 0.02) {
      npc.vx = rand(-30, 30);
      npc.vy = rand(-30, 30);
    }
    npc.x = clamp(npc.x + npc.vx * dt, 20, el.canvas.width - 20);
    npc.y = clamp(npc.y + npc.vy * dt, 20, el.canvas.height - 20);
  });

  nearestNpc = null;
  let best = 60;
  activeCast().forEach((npc) => {
    const d = Math.hypot(player.x - npc.x, player.y - npc.y);
    if (d < best) {
      best = d;
      nearestNpc = npc;
    }
  });

  if (nearestNpc) {
    state.prompt = `Near ${nearestNpc.name}. Press E for a private chat.`;
  } else {
    state.prompt = 'Move with WASD/Arrows. Press E near an islander to chat.';
  }

  const zone = pickZone(player.x, player.y);
  if (zone && zone.name !== state.zone) {
    state.zone = zone.name;
    pushFeed(`Moved to ${zone.name}.`);
    if (zone.name === 'Beach Hut' && PHASES[state.phase] === 'Beach Hut') beachHutConfessional();
  }
}

function drawWorld() {
  ctx.clearRect(0, 0, el.canvas.width, el.canvas.height);
  const grd = ctx.createLinearGradient(0, 0, 0, el.canvas.height);
  grd.addColorStop(0, '#2f2a5a');
  grd.addColorStop(1, '#102135');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, el.canvas.width, el.canvas.height);

  drawWater();
  drawZones();
  drawPaths();
  activeCast().forEach((npc) => drawNpc(npc));
  drawPlayer();

  if (state.scene === 'ceremony') drawCeremonyOverlay();
  if (state.scene === 'challenge') drawChallengeOverlay();
  if (state.scene === 'finale') drawFinaleOverlay();

  if (nearestNpc && state.scene === 'freeRoam') {
    ctx.fillStyle = 'rgba(0,0,0,.6)';
    ctx.fillRect(8, el.canvas.height - 26, 390, 18);
    ctx.fillStyle = '#fff';
    ctx.font = '12px sans-serif';
    ctx.fillText(`E: Chat with ${nearestNpc.name} (${nearestNpc.archetype})`, 12, el.canvas.height - 13);
  }
}

function drawWater() {
  for (let i = 0; i < 7; i++) {
    ctx.strokeStyle = `rgba(80,180,255,${0.08 + i * 0.02})`;
    ctx.beginPath();
    for (let x = 0; x < el.canvas.width; x += 20) {
      const y = 40 + i * 70 + Math.sin((x + performance.now() * 0.08) * 0.012) * 8;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

function drawZones() {
  ZONES.forEach((z) => {
    ctx.beginPath();
    ctx.fillStyle = `${z.c}33`;
    ctx.arc(z.x, z.y, z.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = z.name === state.zone ? '#fff' : '#ffffff55';
    ctx.lineWidth = z.name === state.zone ? 3 : 1;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText(z.name, z.x - z.r / 2, z.y);
  });
}

function drawPaths() {
  ctx.strokeStyle = 'rgba(255,255,255,.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(170, 120); ctx.lineTo(480, 250); ctx.lineTo(760, 120);
  ctx.moveTo(480, 250); ctx.lineTo(190, 390);
  ctx.moveTo(480, 250); ctx.lineTo(800, 390);
  ctx.moveTo(190, 390); ctx.lineTo(480, 445); ctx.lineTo(800, 390);
  ctx.stroke();
}

function drawPlayer() {
  ctx.beginPath();
  ctx.fillStyle = player.color;
  ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#000';
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = '14px sans-serif';
  ctx.fillText('YOU', player.x - 16, player.y - 16);
}

function drawNpc(npc) {
  ctx.beginPath();
  ctx.fillStyle = npc.color;
  ctx.arc(npc.x, npc.y, 10, 0, Math.PI * 2);
  ctx.fill();
  if (nearestNpc && nearestNpc.id === npc.id) {
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.fillStyle = '#fff';
  ctx.font = '12px sans-serif';
  ctx.fillText(`${npc.emoji} ${npc.name}`, npc.x - 25, npc.y - 12);
}

function drawCeremonyOverlay() {
  ctx.fillStyle = 'rgba(0,0,0,.53)';
  ctx.fillRect(230, 130, 500, 200);
  ctx.strokeStyle = '#fff';
  ctx.strokeRect(230, 130, 500, 200);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('RECOUPLING CEREMONY', 280, 180);
  ctx.font = '18px sans-serif';
  ctx.fillText(`Current Couple: ${state.coupledWith}`, 280, 220);
  ctx.fillText('Choose below: Stay Loyal or Twist.', 280, 255);
}

function drawChallengeOverlay() {
  if (!state.challenge) return;
  const c = state.challenge;
  ctx.fillStyle = 'rgba(0,0,0,.5)';
  ctx.fillRect(250, 150, 460, 220);
  ctx.strokeStyle = '#fff';
  ctx.strokeRect(250, 150, 460, 220);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(c.title.toUpperCase(), 310, 195);
  ctx.font = '17px sans-serif';
  ctx.fillText(`Time: ${c.timer.toFixed(1)}s`, 300, 235);
  ctx.fillText(`Score: ${c.score}/${c.target}`, 300, 265);
  ctx.fillText(c.instructions, 300, 300);
  if (c.id === 'lie-detector') {
    ctx.fillStyle = c.truthWindow ? '#6ede8a' : '#ff6b6b';
    ctx.fillRect(540, 220, 130, 52);
    ctx.fillStyle = '#111';
    ctx.fillText(c.truthWindow ? 'TRUTH' : 'LIE', 576, 252);
  }
}

function drawFinaleOverlay() {
  ctx.fillStyle = 'rgba(0,0,0,.65)';
  ctx.fillRect(190, 130, 580, 250);
  ctx.strokeStyle = '#fff';
  ctx.strokeRect(190, 130, 580, 250);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText('THE GRAND FINALE', 350, 185);
  ctx.font = '19px sans-serif';
  ctx.fillText(`Coupled With: ${state.coupledWith}`, 240, 230);
  ctx.fillText(`Public Vote: ${state.publicVote}%`, 240, 260);
  ctx.fillText('Press Advance Phase for ending reveal.', 240, 305);
}

function pickZone(x, y) {
  return ZONES.find((z) => Math.hypot(x - z.x, y - z.y) < z.r);
}

function interact() {
  if (state.scene === 'challenge') {
    challengeTap();
    return;
  }

  if (!nearestNpc) return;
  const npc = nearestNpc;
  setNarrator(`Narrator: You pull ${npc.name} for a private chat in the ${state.zone}.`);
  pushFeed(`Private chat with ${npc.name} in ${state.zone}.`);

  state.influence = clamp(state.influence + 2);
  npc.trust = clamp(npc.trust + 5);

  if (state.zone === 'Garden' && Math.random() < 0.22) {
    state.loyalty = clamp(state.loyalty + 4);
    pushFeed(`${npc.name} opens up emotionally in the Garden. Loyalty +4.`);
  }

  audio.beep(540, 0.08);
  updateUI();
}

function advancePhase() {
  if (state.scene === 'challenge') return;

  if (state.episode === 9 && state.phase === 5) {
    finishSeason();
    return;
  }

  state.phase += 1;
  if (state.phase >= PHASES.length) {
    state.phase = 0;
    state.episode += 1;
    pushFeed(`🌅 Episode ${state.episode + 1}: ${EPISODES[state.episode].title}`);
    setNarrator(`Narrator: New day in paradise. ${EPISODES[state.episode].title} begins.`);
    if (state.episode >= 9) state.scene = 'finale';
  } else {
    const phase = PHASES[state.phase];
    pushFeed(`Phase advanced to ${phase}.`);
    if (phase === 'Challenge') startChallenge();
    if (phase === 'Ceremony') recouplingCeremony();
    if (phase === 'Beach Hut') beachHutConfessional();
  }

  updatePublicVote();
  updateUI();
}

function updatePublicVote() {
  state.publicVote = clamp(Math.round((state.public * 0.55 + state.influence * 0.25 + (100 - state.drama / 60) * 0.2)));
}

function recouplingCeremony() {
  state.scene = 'ceremony';
  setNarrator('Narrator: Firepit silence. It is time to recouple.');
  pushFeed('🔥 Recoupling ceremony started at the Firepit.');

  const candidate = activeCast().slice().sort((a, b) => (b.attraction + b.trust) - (a.attraction + a.trust))[0];

  if (state.loyalty > 62 && state.coupledWith !== 'Single') {
    state.public = clamp(state.public + 6);
    pushFeed(`You stay loyal with ${state.coupledWith}. Public approves.`);
  } else {
    state.coupledWith = candidate.name;
    state.drama = clamp(state.drama + 160, 0, 6000);
    pushFeed(`Shock recoupling: you choose ${candidate.name}.`);
    textBomb(`${candidate.name} was not expecting your recoupling speech.`);
  }

  if (Math.random() < 0.3) {
    const dumped = pick(activeCast().filter((c) => c.name !== state.coupledWith));
    if (dumped) {
      dumped.status = 'dumped';
      dumped.x = -100;
      dumped.y = -100;
      pushFeed(`🧳 ${dumped.name} is dumped from the villa.`);
    }
  }

  setTimeout(() => {
    state.scene = 'freeRoam';
    updateUI();
  }, 1000);
}

function beachHutConfessional() {
  const q = EPISODES[state.episode].beats['Beach Hut'];
  const honest = state.loyalty >= 50;

  if (honest) {
    state.public = clamp(state.public + 8);
    pushFeed(`🎥 Beach Hut honesty: "${q}"`);
    setNarrator('Narrator: That honesty lands well with the public.');
  } else {
    state.drama = clamp(state.drama + 80, 0, 6000);
    pushFeed(`🎥 Beach Hut deflection: "${q}"`);
    setNarrator('Narrator: That felt performative. Islanders noticed.');
  }
}

function startChallenge() {
  const base = CHALLENGES[state.episode % CHALLENGES.length];
  state.scene = 'challenge';
  state.challenge = {
    id: base.id,
    title: base.title,
    instructions: base.instructions,
    timer: base.duration,
    target: base.target,
    score: 0,
    active: true,
    truthWindow: true,
    rhythmBeat: 0,
  };
  setNarrator(`Narrator: Challenge live — ${base.title}. ${base.instructions}`);
  pushFeed(`🏁 Challenge started: ${base.title}.`);
}

function challengeTap() {
  if (state.scene !== 'challenge' || !state.challenge?.active) return;
  const c = state.challenge;

  if (c.id === 'lie-detector') {
    if (c.truthWindow) c.score += 2;
    else c.score -= 1;
  } else if (c.id === 'couple-quiz') {
    c.score += (c.rhythmBeat > 0.5 ? 2 : 1);
  } else {
    c.score += 1;
  }

  audio.beep(880, 0.04, 'square');
}

function challengeTick(dt) {
  if (state.scene !== 'challenge' || !state.challenge?.active) return;
  const c = state.challenge;
  c.timer -= dt;

  if (c.id === 'lie-detector') {
    if (Math.random() < 0.06) c.truthWindow = !c.truthWindow;
  }
  if (c.id === 'couple-quiz') {
    c.rhythmBeat = (c.rhythmBeat + dt * 2.2) % 1;
  }

  if (c.timer <= 0) {
    c.active = false;
    resolveChallenge(c);
  }
}

function resolveChallenge(c) {
  if (c.score >= c.target) {
    state.public = clamp(state.public + 10);
    state.influence = clamp(state.influence + 8);
    state.money = Math.min(50000, state.money + 2500);
    pushFeed(`🏆 Challenge win in ${c.title} (${c.score}/${c.target}).`);
    setNarrator('Narrator: Huge challenge win. The villa and public are impressed.');
    award('Challenge Champion');
  } else {
    state.drama = clamp(state.drama + 70, 0, 6000);
    pushFeed(`💥 Challenge loss in ${c.title} (${c.score}/${c.target}).`);
    setNarrator('Narrator: Tough result. Expect shade at tonight\'s party.');
  }

  state.scene = 'freeRoam';
  state.challenge = null;
  updateUI();
}

function finishSeason() {
  state.scene = 'finale';
  updatePublicVote();

  let ending = 'Money Ending: You prioritize strategy and secure the bag.';
  if (state.loyalty >= 72 && state.publicVote >= 65) {
    ending = 'Love Ending: You split £50,000 with your partner and leave together.';
  } else if (state.drama >= 3500) {
    ending = 'Chaos Ending: You steal £50,000 and become a villa legend.';
  } else if (state.influence >= 75) {
    ending = 'Hero Ending: You become the villa peacemaker icon.';
  } else if (state.publicVote >= 75) {
    ending = 'Fan Favorite Ending: You lose love but win the nation.';
  } else if (state.coupledWith === 'Single') {
    ending = 'Friendship Ending: You leave single but respected.';
  }

  pushFeed(`🏁 FINALE RESULT: ${ending}`);
  pushFeed(`Achievements: ${state.achievements.join(', ') || 'None unlocked'}`);
  setNarrator(`Narrator: Final result — ${ending}`);
  alert(`Season Complete\n\n${ending}\n\nAchievements: ${state.achievements.length}`);
  updateUI();
}

function saveGame() {
  const payload = { state, player, cast: CAST };
  localStorage.setItem('fruit-love-island-opengame-inspired', JSON.stringify(payload));
  pushFeed('💾 Save complete.');
  updateUI();
}

function loadGame() {
  const raw = localStorage.getItem('fruit-love-island-opengame-inspired');
  if (!raw) return;
  const data = JSON.parse(raw);
  Object.assign(state, data.state);
  Object.assign(player, data.player);
  data.cast.forEach((npc, i) => Object.assign(CAST[i], npc));
  pushFeed('📂 Save loaded.');
  updateUI();
}

function resetGame() { location.reload(); }

function frame(t) {
  const dt = Math.min(0.033, (t - last) / 1000);
  last = t;

  frameCount += 1;
  fpsTime += dt;
  if (fpsTime > 0.5) {
    el.fpsBadge.textContent = `FPS: ${Math.round(frameCount / fpsTime)}`;
    frameCount = 0;
    fpsTime = 0;
  }

  worldUpdate(dt);
  challengeTick(dt);
  drawWorld();
  requestAnimationFrame(frame);
}

function setupInput() {
  window.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    if (e.key.toLowerCase() === 'e') interact();
  });
  window.addEventListener('keyup', (e) => { keys[e.key] = false; });

  el.canvas.addEventListener('click', () => {
    if (state.scene === 'challenge') challengeTap();
    else interact();
  });
  document.getElementById('interactBtn').addEventListener('click', interact);

  const touch = { active: false, sx: 0, sy: 0 };
  const max = 34;

  const moveStick = (dx, dy) => {
    const d = Math.hypot(dx, dy) || 1;
    const clamped = Math.min(max, d);
    const x = (dx / d) * clamped;
    const y = (dy / d) * clamped;
    el.stick.style.transform = `translate(${x}px, ${y}px)`;
    keys.a = x < -8; keys.d = x > 8; keys.w = y < -8; keys.s = y > 8;
  };

  el.joystick.addEventListener('touchstart', (e) => {
    touch.active = true;
    const t = e.touches[0];
    touch.sx = t.clientX;
    touch.sy = t.clientY;
  }, { passive: true });

  el.joystick.addEventListener('touchmove', (e) => {
    if (!touch.active) return;
    const t = e.touches[0];
    moveStick(t.clientX - touch.sx, t.clientY - touch.sy);
  }, { passive: true });

  const endTouch = () => {
    touch.active = false;
    el.stick.style.transform = 'translate(0px, 0px)';
    keys.a = keys.d = keys.w = keys.s = false;
  };

  el.joystick.addEventListener('touchend', endTouch, { passive: true });
  el.joystick.addEventListener('touchcancel', endTouch, { passive: true });

  const media = window.matchMedia('(max-width: 700px)');
  const applyMobile = () => {
    if (media.matches) {
      el.mobileControls.classList.remove('hidden');
      el.mobileControls.setAttribute('aria-hidden', 'false');
    } else {
      el.mobileControls.classList.add('hidden');
      el.mobileControls.setAttribute('aria-hidden', 'true');
    }
  };

  applyMobile();
  media.addEventListener('change', applyMobile);
}

function boot() {
  setupInput();
  updatePublicVote();
  updateUI();
  requestAnimationFrame(frame);

  pushFeed('OpenGame-inspired build loop applied: template structure + iterative debug systems.');
  pushFeed('Engine booted instantly with zero external assets.');
  updateUI();
}

document.getElementById('nextPhase').onclick = advancePhase;
document.getElementById('startChallenge').onclick = startChallenge;
document.getElementById('saveBtn').onclick = saveGame;
document.getElementById('loadBtn').onclick = loadGame;
document.getElementById('resetBtn').onclick = resetGame;

boot();
