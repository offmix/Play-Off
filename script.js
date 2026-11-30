// ゲーム一覧はこのファイル内で管理します。
// 人気ゲームは popularGamePaths にパスを追加して手動で選びます。
// ゲームを複数の特集に表示する場合は additionalSections にパスとセクション名を追加します。
const sectionConfig = {
  popularGamePaths: [],
  additionalSections: {
    // 'Games/Example.html': ['おすすめ', '特集']
  }
};

const games = [
  { title: 'Brawl Stars 3D', genre: 'action', path: 'Games/Brawl Simulator 3D.html' },
  { title: 'Drift Hunters', genre: 'racing', path: 'Games/Drift Hunters.html' },
  { title: 'Geometry Dash', genre: 'action', path: 'Games/Geometry Dash.html' },
  { title: 'Madalin Stunt Cars 2', genre: 'racing', path: 'Games/Madalin Stunt Cars 2.html' },
  { title: 'Madalin Stunt Cars 3', genre: 'racing', path: 'Games/Madalin Stunt Cars 3.html' },
  { title: 'Real Flight Simulator', genre: 'simulator', path: 'Games/RFS.html' },
  { title: 'Slope', genre: 'action', path: 'Games/Slope.html' },
  { title: 'Slope 2 Player', genre: 'action', path: 'Games/Slope 2 Player.html' },
  { title: 'Slope 3', genre: 'action', path: 'Games/Slope3.html' },
  { title: 'Survivor.io', genre: 'iogame', path: 'Games/Survivor.io.html' },
  { title: 'GTA Vice City', genre: 'action', path: 'Games/GTA Vice City.html' },
  { title: 'GTA III', genre: 'action', path: 'Games/Grand Theft Auto 3.html' },
  { title: 'Paper.io', genre: 'iogame', path: 'Games/Paperio.html' },
  { title: 'Cookie Clicker', genre: 'casual', path: 'Games/CookieClicker.html' },
  { title: 'Undertale', genre: 'casual', path: 'Games/Undertale.html' },
  { title: 'Slither.io', genre: 'iogame', path: 'Games/Slither.io.html' },
  { title: 'Block Blast', genre: 'casual', path: 'Games/Block Blast.html' },
  { title: 'R.E.P.O', genre: 'action', path: 'Games/REPO.html' },
  { title: 'Snow.io', genre: 'iogame', path: 'Games/Snow.io.html' },
  { title: 'Snowride', genre: 'casual', path: 'Games/Snowride.html' },
  { title: 'ちいかわパズル', genre: 'puzzle', path: 'Games/Chikawa.html' },
  { title: "Burnin' Rubber 5 XS", genre: 'racing', path: "Games/Burnin' Rubber 5 XS.html" },
  { title: 'Agar.io', genre: 'iogame', path: 'Games/Agar.io.html' },
  { title: 'MR Racer', genre: 'racing', path: 'Games/Mr.Racer.html' },
  { title: 'Runner Template', genre: 'casual', path: 'Games/Runner Template.html' },
  { title: 'Granny', genre: 'horror', path: 'Games/Granny.html' },
  { title: 'State.io', genre: 'iogame', path: 'Games/State.io.html' },
  { title: 'Super Liquid Soccer', genre: 'sport', path: 'Games/Super Liquid Soccer.html' },
  { title: 'Parking Fury', genre: 'simulator', path: 'Games/Parking Fury.html' },
  { title: 'TimeShooter 2', genre: 'Shooting', path: 'Games/TimeShooter 2.html' },
  { title: 'TimeShooter 1', genre: 'Shooting', path: 'Games/Time Shooter 1.html' },
  { title: 'Hole.io', genre: 'iogame', path: 'Games/Hole.io.html' },
  { title: 'CrazyCars', genre: 'racing', path: 'Games/CrazyCars.html' },
  { title: "Papa's Sushiria", genre: 'simulator', path: "Games/Papa's Sushiria.html" },
  { title: 'StickMan Hook', genre: 'casual', path: 'Games/StickMan Hook.html' },
  { title: 'Count Control', genre: 'casual', path: 'Games/Count Masters_ Stickman Gamesindex.html' },
  { title: 'Level Devil', genre: 'casual', path: 'Games/LevelDevil.html' },
  { title: 'Rally Point', genre: 'racing', path: 'Games/RallyPoint.html' },
  { title: 'Smash Karts', genre: 'racing', path: 'Games/Smash Karts.html' },
  { title: 'Super Star Car', genre: 'racing', path: 'Games/Super Star Car.html' },
  { title: 'AquaPark.io', genre: 'iogame', path: 'Games/Aquapark.io' },
  { title: 'FIFA 10', genre: 'sport', path: 'Games/FIFA 10.html' },
  { title: 'FIFA 11', genre: 'sport', path: 'Games/FIFA 11.html' },
  { title: 'Granny 2', genre: 'horror', path: 'Games/Granny 2.html' },
  { title: 'Speed Stars', genre: 'sport', path: 'Games/Speed Stars.html' },
  { title: 'Fortzone Battle Royale', genre: 'Shooting', path: 'Games/Fortzone Battle Royale.html' },
  { title: 'Rocket Goal.io', genre: 'iogame', path: 'Games/Rocket Goal.io.html' },
  { title: '1v1.lol', genre: 'Shooting', path: 'Games/1v1.lol.html' },
  { title: 'A Small World Cup', genre: 'sport', path: 'Games/A Small World Cup.html' },
  { title: 'CG FC 25', genre: 'sport', path: 'Games/CG FC 25.html' },
  { title: 'Super Hot', genre: 'Shooting', path: 'Games/Superhot.html' },
  { title: 'Scrap Metal 3', genre: 'racing', path: 'Games/Scrap Metal 3.html' },
  { title: 'Crush Cars 3D', genre: 'racing', path: 'Games/Crush Cars 3D.html' },
  { title: 'Slowroads', genre: 'racing', path: 'Games/slowroads.html' },
  { title: 'Subway Surfers', genre: 'casual', path: 'Games/subway-surfers.html' },
  { title: 'Granny 3', genre: 'horror', path: 'Games/Granny 3.html' }
];

const genreLabels = {
  action: 'アクション', racing: 'レーシング', casual: 'カジュアル',
  simulator: 'シミュレーター', iogame: 'ioゲーム', puzzle: 'パズル',
  horror: 'ホラー', sport: 'スポーツ', shooting: 'シューティング'
};
const genreOrder = ['action', 'racing', 'casual', 'iogame', 'horror', 'sport', 'simulator', 'puzzle', 'shooting'];
const container = document.getElementById('allGamesContainer');
const searchInput = document.getElementById('searchInput');
const noResults = document.getElementById('noResults');
const categoryButtons = [...document.querySelectorAll('.category-btn')];
let activeGenre = 'all';

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}
function getGenreLabel(genre) {
  return genreLabels[genre.toLowerCase()] || 'その他';
}
function createGameCard(game) {
  const title = escapeHTML(game.title);
  const path = escapeHTML(game.path);
  const initials = escapeHTML([...game.title].slice(0, 2).join(''));
  return `<a href="${path}" class="game-card" target="_blank" rel="noopener noreferrer" aria-label="${title}をプレイ">
    <div class="game-thumbnail game-thumbnail-fallback" aria-hidden="true"><span>${initials}</span></div>
    <div class="game-info"><h3 class="game-title">${title}</h3><span class="game-genre">${escapeHTML(getGenreLabel(game.genre))}</span>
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
  const term = searchInput.value.trim().toLocaleLowerCase('ja');
  const filtered = games.filter((game) => {
    const genreMatch = activeGenre === 'all' || game.genre.toLowerCase() === activeGenre.toLowerCase();
    const searchMatch = !term || `${game.title} ${getGenreLabel(game.genre)}`.toLocaleLowerCase('ja').includes(term);
    return genreMatch && searchMatch;
  });
  if (!filtered.length) {
    container.innerHTML = '';
    noResults.hidden = false;
    return;
  }
  noResults.hidden = true;
  const sections = [];
  if (activeGenre === 'all' && !term) {
    const popular = filtered.filter((game) => sectionConfig.popularGamePaths.includes(game.path));
    sections.push(createSection('人気ゲーム', popular, 'popular-section'));
  }
  const genres = [...new Set(filtered.map((game) => game.genre))].sort((a, b) => {
    const ai = genreOrder.indexOf(a.toLowerCase());
    const bi = genreOrder.indexOf(b.toLowerCase());
    return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
  });
  genres.forEach((genre) => sections.push(createSection(getGenreLabel(genre), filtered.filter((game) => game.genre === genre))));
  if (activeGenre === 'all' && !term) {
    const custom = new Map();
    Object.entries(sectionConfig.additionalSections).forEach(([path, names]) => {
      const game = filtered.find((entry) => entry.path === path);
      if (!game || !Array.isArray(names)) return;
      names.forEach((name) => {
        if (!custom.has(name)) custom.set(name, []);
        if (!custom.get(name).some((entry) => entry.path === game.path)) custom.get(name).push(game);
      });
    });
    custom.forEach((sectionGames, name) => sections.push(createSection(name, sectionGames)));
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
renderGames();
