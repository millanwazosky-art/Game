const EPISODES = [
  { title: 'First Impressions', bomb: 'One islander reveals they already know another from outside.' },
  { title: 'Heads Will Turn', bomb: 'A late-night bombshell steals someone from a couple.' },
  { title: 'The Truth Comes Out', bomb: 'A secret kiss is exposed by text.' },
  { title: 'Casa Amor Begins', bomb: 'Video clips from Casa Amor are sent to the main villa.' },
  { title: 'The Reunion', bomb: 'Casa Amor kissing receipts create fallout.' },
  { title: 'Exes in the Villa', bomb: 'An ex drops a warning about your partner.' },
  { title: 'Heartbreak Hotel', bomb: 'Hotel footage reveals betrayal.' },
  { title: 'Family Day', bomb: 'A parent reveals someone has a relationship outside.' },
  { title: 'The Final Dates', bomb: 'Public favorite reveal shocks the villa.' },
  { title: 'The Grand Finale', bomb: 'LOVE or MONEY: split or steal £50,000.' },
];

const PHASES = ['Morning', 'Challenge', 'Afternoon', 'Evening', 'Ceremony', 'Beach Hut'];

const ZONES = ['Main Villa', 'Firepit', 'Pool', 'Garden', 'Casa Amor', 'Beach Hut', 'Hideaway', 'Heartbreak Hotel'];

const CAST = [
  ['Strawberina', '🍓', '#ff3366', 'Drama Queen'],
  ['Watermelina', '🍉', '#33cc66', 'Cool Girl'],
  ['Bananito', '🍌', '#ffdd00', 'Fan Favorite'],
  ['Pinapina', '🍍', '#ffaa00', 'Bombshell'],
  ['Mangella', '🥭', '#ff7700', 'Messy Flirt'],
  ['Kiwilo', '🥝', '#66cc33', 'Smooth Talker'],
  ['Cherrybom', '🍒', '#cc0033', 'Femme Fatale'],
  ['Peachy', '🍑', '#ffaa88', 'Sweetheart'],
  ['Dr. Grapely', '🍇', '#8844ff', 'Intellectual'],
  ['Lemony', '🍋', '#ffee44', 'Sour but Loyal'],
  ['Coconutty', '🥥', '#8b6914', 'Wild Card'],
  ['Dragonfruita', '🐉', '#ff1493', 'Final Boss'],
].map(([name, emoji, color, archetype]) => ({
  name, emoji, color, archetype,
  attraction: 50,
  friendship: 50,
  trust: 50,
  resentment: 0,
  loyalty: 40 + Math.floor(Math.random() * 60),
}));

const state = {
  episode: 0,
  phase: 0,
  zone: 'Main Villa',
  loyalty: 50,
  influence: 50,
  publicFavorite: 50,
  drama: 0,
  timeline: ['Season started in the villa.'],
};

const ui = {
  episodeBadge: document.getElementById('episodeBadge'),
  phaseBadge: document.getElementById('phaseBadge'),
  zoneBadge: document.getElementById('zoneBadge'),
  sceneTitle: document.getElementById('sceneTitle'),
  narrator: document.getElementById('narrator'),
  choices: document.getElementById('choices'),
  castCards: document.getElementById('castCards'),
  zones: document.getElementById('zones'),
  timeline: document.getElementById('timeline'),
  loyalty: document.getElementById('loyalty'),
  influence: document.getElementById('influence'),
  publicFav: document.getElementById('publicFav'),
  drama: document.getElementById('drama'),
  loyaltyValue: document.getElementById('loyaltyValue'),
  influenceValue: document.getElementById('influenceValue'),
  publicFavValue: document.getElementById('publicFavValue'),
  dramaValue: document.getElementById('dramaValue'),
  dramaTier: document.getElementById('dramaTier'),
};

const choiceTemplates = [
  { type: 'flirt', text: 'Flirt with your type on paper 💕', effects: { attraction: 12, drama: 40, loyalty: -8 } },
  { type: 'shade', text: 'Throw playful shade in front of everyone 😈', effects: { drama: 80, influence: -4, resentment: 12 } },
  { type: 'support', text: 'Back your bestie and calm tension 🤝', effects: { influence: 9, drama: -20, friendship: 10 } },
  { type: 'snake', text: 'Spread a strategic rumor 🐍', effects: { drama: 120, influence: -10, publicFavorite: -3 } },
  { type: 'loyal', text: 'Stay loyal to your current partner 🫶', effects: { loyalty: 14, trust: 12, drama: -10, publicFavorite: 6 } },
];

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function dramaTier(score) {
  if (score < 500) return 'Chill villa vibes';
  if (score < 1500) return 'Tension rising';
  if (score < 3000) return 'Toxic environment';
  if (score < 5000) return 'Absolute chaos';
  return 'Legendary status';
}

function randomIslander() {
  return CAST[Math.floor(Math.random() * CAST.length)];
}

function renderCast() {
  ui.castCards.innerHTML = '';
  CAST.forEach((c) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.style.borderLeftColor = c.color;
    card.innerHTML = `
      <strong>${c.emoji} ${c.name}</strong>
      <small>${c.archetype}</small>
      <small>Attraction: ${c.attraction}</small>
      <small>Trust: ${c.trust}</small>
      <small>Resentment: ${c.resentment}</small>
    `;
    ui.castCards.appendChild(card);
  });
}

function renderZones() {
  ui.zones.innerHTML = '';
  ZONES.forEach((zone) => {
    const button = document.createElement('button');
    button.className = `zone ${state.zone === zone ? 'active' : ''}`;
    button.textContent = zone;
    button.onclick = () => {
      state.zone = zone;
      state.timeline.unshift(`Explored ${zone}.`);
      advanceNarration(`You walk to the ${zone}. The villa's vibes shift instantly.`);
      render();
    };
    ui.zones.appendChild(button);
  });
}

function applyChoice(template) {
  const target = randomIslander();
  const e = template.effects;

  state.drama = clamp(state.drama + (e.drama || 0), 0, 6000);
  state.loyalty = clamp(state.loyalty + (e.loyalty || 0));
  state.influence = clamp(state.influence + (e.influence || 0));
  state.publicFavorite = clamp(state.publicFavorite + (e.publicFavorite || 0));

  target.attraction = clamp(target.attraction + (e.attraction || 0));
  target.friendship = clamp(target.friendship + (e.friendship || 0));
  target.trust = clamp(target.trust + (e.trust || 0));
  target.resentment = clamp(target.resentment + (e.resentment || 0));

  const line = `${template.type.toUpperCase()}: ${template.text} (${target.name} reacts).`;
  state.timeline.unshift(line);
  advanceNarration(generateNarratorLine(template.type, target));

  if ([500, 1500, 3000, 5000].includes(state.drama)) {
    triggerBombshell();
  }
  render();
}

function generateNarratorLine(type, target) {
  const lines = {
    flirt: `${target.name}'s head is wobbling like a fruit bowl in turbulence. That's grafting with intent. 💘`,
    shade: `That was snakey behavior with premium delivery. Someone's definitely getting pied later. ☕`,
    support: `Unexpected maturity? In this villa? Producers are shaking. 🤯`,
    snake: `Phones are buzzing and trust is in the bin. You chose chaos and the villa noticed. 📱`,
    loyal: `Loyalty in this economy? The public might just crown you. 👑`,
  };
  return `Narrator: ${lines[type]}`;
}

function triggerBombshell() {
  const episode = EPISODES[state.episode];
  state.timeline.unshift(`BOMBSHELL: ${episode.bomb}`);
  advanceNarration(`Narrator: TEXT ALERT! ${episode.bomb}`);
}

function advanceNarration(text) {
  ui.narrator.textContent = text;
}

function renderTimeline() {
  ui.timeline.innerHTML = '';
  state.timeline.slice(0, 10).forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    ui.timeline.appendChild(li);
  });
}

function renderChoices() {
  ui.choices.innerHTML = '';
  choiceTemplates.forEach((choice) => {
    const button = document.createElement('button');
    button.className = `choice ${choice.type}`;
    button.textContent = choice.text;
    button.onclick = () => applyChoice(choice);
    ui.choices.appendChild(button);
  });
}

function nextPhase() {
  state.phase += 1;
  if (state.phase >= PHASES.length) {
    state.phase = 0;
    state.episode += 1;
    if (state.episode >= EPISODES.length) {
      endSeason();
      return;
    }
    state.timeline.unshift(`Episode ${state.episode + 1} begins: ${EPISODES[state.episode].title}`);
    advanceNarration(`Narrator: New day, new drama. Welcome to ${EPISODES[state.episode].title}.`);
  } else {
    state.timeline.unshift(`Phase changed to ${PHASES[state.phase]}.`);
  }
  if (PHASES[state.phase] === 'Challenge') {
    runChallenge();
  }
  render();
}

function runChallenge() {
  const score = Math.floor(Math.random() * 101);
  if (score > 60) {
    state.publicFavorite = clamp(state.publicFavorite + 8);
    state.influence = clamp(state.influence + 5);
    state.timeline.unshift(`Challenge win! You smashed Raunchy Race with score ${score}.`);
    advanceNarration('Narrator: Absolute scenes! You ate that challenge and left no crumbs. 🏁');
  } else {
    state.drama = clamp(state.drama + 60, 0, 6000);
    state.timeline.unshift(`Challenge flop with score ${score}; rivals are chirping.`);
    advanceNarration('Narrator: Oof. That challenge performance had second-hand embarrassment energy. 😬');
  }
}

function endSeason() {
  const result = state.loyalty > 70 && state.publicFavorite > 60
    ? 'LOVE ENDING: You split the £50,000 and walk away as villa royalty.'
    : state.drama > 3500
      ? 'CHAOS ENDING: You steal the £50,000 and become the villain icon.'
      : 'MONEY ENDING: You choose strategy over sentiment and secure the bag.';

  state.episode = EPISODES.length - 1;
  state.phase = PHASES.length - 1;
  state.timeline.unshift(`FINALE: ${result}`);
  advanceNarration(`Narrator: Season complete. ${result}`);
  render();
  alert(`Season Complete!\n\n${result}`);
}

function saveGame() {
  localStorage.setItem('fruit-love-island-save', JSON.stringify({ state, cast: CAST }));
  state.timeline.unshift('Game saved locally.');
  render();
}

function loadGame() {
  const raw = localStorage.getItem('fruit-love-island-save');
  if (!raw) return;

  const parsed = JSON.parse(raw);
  Object.assign(state, parsed.state);
  parsed.cast.forEach((saved, i) => Object.assign(CAST[i], saved));
  state.timeline.unshift('Save loaded.');
  render();
}

function resetGame() {
  location.reload();
}

function render() {
  const currentEpisode = EPISODES[state.episode];
  ui.episodeBadge.textContent = `Episode ${state.episode + 1} / ${EPISODES.length}: ${currentEpisode.title}`;
  ui.phaseBadge.textContent = PHASES[state.phase];
  ui.zoneBadge.textContent = state.zone;
  ui.sceneTitle.textContent = `${PHASES[state.phase]} — ${currentEpisode.title}`;

  ui.loyalty.value = state.loyalty;
  ui.influence.value = state.influence;
  ui.publicFav.value = state.publicFavorite;
  ui.drama.value = state.drama;

  ui.loyaltyValue.textContent = state.loyalty;
  ui.influenceValue.textContent = state.influence;
  ui.publicFavValue.textContent = `${state.publicFavorite}%`;
  ui.dramaValue.textContent = state.drama;
  ui.dramaTier.textContent = dramaTier(state.drama);

  renderCast();
  renderZones();
  renderChoices();
  renderTimeline();
}

document.getElementById('advanceBtn').onclick = nextPhase;
document.getElementById('saveBtn').onclick = saveGame;
document.getElementById('loadBtn').onclick = loadGame;
document.getElementById('resetBtn').onclick = resetGame;

render();
