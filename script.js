const CATALOG_URL = 'https://raw.githubusercontent.com/offmix/Play-Off/aacbceb2816ec1b78bf399b811bf0c51c139764d/script.js';

// 人気ゲームは管理者が手動で選びます。複数セクションへの掲載はパスごとに設定できます。
const sectionConfig = {
  popularGamePaths: [],
  additionalSections: {
    // 'Games/Example.html': ['おすすめ', '特集']
  }
};

const genreLabels = {
  action: 'アクション', racing: 'レーシング', casual: 'カジュアル',
  simulator: 'シミュレーター', Simulator: 'シミュレーター', iogame: 'ioゲーム',
  puzzle: 'パズル', horror: 'ホラー', sport: 'スポーツ', Shooting: 'シューティング'
};
const genreOrder = ['action', 'racing', 'casual', 'iogame', 'horror', 'sport', 'simulator', 'puzzle', 'Shooting'];
const container = document.getElementById('allGamesContainer');
const searchInput = document.getElementById('searchInput');
const noResults = document.getElementById('noResults');
const categoryButtons = [...document.querySelectorAll('.category-btn')];
let games = [];
let activeGenre = 'all';

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}
function getGenreLabel(genre) {
  return genreLabels[genre] || 'その他';
}
function createGameCard(game) {
  const title = escapeHTML(game.title);
  const path = escapeHTML(game.path);
  const thumb = escapeHTML(game.thumb);
  return `<a href="${path}" class="game-card" target="_blank" rel="noopener noreferrer" aria-label="${title}をプレイ">
    <div class="game-thumbnail" style="background-image:url('${thumb}')"></div>
    <div class="game-info"><h3 class="game-title">${title}</h3>
      <span class="card-open" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7L8 5Z"/></svg></span>
    </div></a>`;
}
function createSection(title, sectionGames, extraClass = '') {
  if (!sectionGames.length) return '';
  return `<section class="game-section ${extraClass}" aria-label="${escapeHTML(title)}">
    <div class="section-heading"><h2>${escapeHTML(title)}</h2><span class="section-count">${sectionGames.length}</span></div>
    <div class="games-grid">${sectionGames.map(createGameCard).join('')}</div>
  </section>`;
}
function renderGames() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase('ja');
  const filtered = games.filter((game) => {
    const genreMatch = activeGenre === 'all' || game.genre.toLowerCase() === activeGenre.toLowerCase();
    const searchMatch = !searchTerm || `${game.title} ${getGenreLabel(game.genre)}`.toLocaleLowerCase('ja').includes(searchTerm);
    return genreMatch && searchMatch;
  });

  if (!filtered.length) {
    container.innerHTML = '';
    noResults.hidden = false;
    return;
  }
  noResults.hidden = true;

  const sections = [];
  if (activeGenre === 'all' && !searchTerm) {
    const popularGames = filtered.filter((game) => sectionConfig.popularGamePaths.includes(game.path));
    sections.push(createSection('人気ゲーム', popularGames, 'popular-section'));
  }

  const genres = [...new Set(filtered.map((game) => game.genre))].sort((a, b) => {
    const aIndex = genreOrder.indexOf(a);
    const bIndex = genreOrder.indexOf(b);
    return (aIndex < 0 ? 99 : aIndex) - (bIndex < 0 ? 99 : bIndex);
  });
  genres.forEach((genre) => {
    sections.push(createSection(getGenreLabel(genre), filtered.filter((game) => game.genre === genre)));
  });

  if (activeGenre === 'all' && !searchTerm) {
    const customSections = new Map();
    Object.entries(sectionConfig.additionalSections).forEach(([gamePath, sectionNames]) => {
      const game = filtered.find((entry) => entry.path === gamePath);
      if (!game || !Array.isArray(sectionNames)) return;
      sectionNames.forEach((sectionName) => {
        if (!customSections.has(sectionName)) customSections.set(sectionName, []);
        customSections.get(sectionName).push(game);
      });
    });
    customSections.forEach((sectionGames, sectionName) => sections.push(createSection(sectionName, sectionGames)));
  }
  container.innerHTML = sections.join('');
}

searchInput.addEventListener('input', renderGames);
categoryButtons.forEach((button) => button.addEventListener('click', () => {
  activeGenre = button.dataset.genre;
  categoryButtons.forEach((item) => {
    const selected = item === button;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  renderGames();
}));

const menuToggle = document.getElementById('menuToggle');
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const collapsed = document.body.classList.toggle('sidebar-collapsed');
    menuToggle.setAttribute('aria-expanded', String(!collapsed));
  });
}

// 既存カタログを利用し、データや設定ファイルを増やさず script.js にまとめる。
fetch(CATALOG_URL)
  .then((response) => {
    if (!response.ok) throw new Error(`ゲーム一覧の取得に失敗しました (${response.status})`);
    return response.text();
  })
  .then((source) => {
    const catalogMatch = source.match(/const games = \[[\s\S]*?\n\];/);
    if (!catalogMatch) throw new Error('ゲーム一覧の形式を読み取れません');
    games = new Function(`${catalogMatch[0]}; return games;`)();
    renderGames();
  })
  .catch((error) => {
    console.error(error);
    container.innerHTML = '<p class="section-empty">ゲーム一覧を読み込めませんでした。時間をおいて再読み込みしてください。</p>';
    noResults.hidden = true;
  });
