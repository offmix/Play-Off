const games = [
  { id: 1, title: 'Brawl Stars 3D', genre: 'action', path: 'Games/Brawl Simulator 3D.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzU[...]
  { id: 2, title: 'Drift Hunters', genre: 'racing', path: 'Games/Drift Hunters.html', thumb: 'https://imgs.crazygames.com/games/drift-hunters/cover-1656950639575.png?metadata=none&quality=100&width[...] 
  { id: 3, title: 'Geometry Dash', genre: 'action', path: 'Games/Geometry Dash.html', thumb: 'https://imgs.crazygames.com/games/geometry-dash-online/cover_16x9-1732744370399.png?metadata=none&quali[...]' },
  { id: 4, title: 'Madalin Stunt Cars 2', genre: 'racing', path: 'Games/Madalin Stunt Cars 2.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNO5-ZGXM41qjQ_UwUKrS35OyZrHkyiFTr4[...]' },
  { id: 5, title: 'Madalin Stunt Cars 3', genre: 'racing', path: 'Games/Madalin Stunt Cars 3.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSllDuVPEWFXX8xdCdDT5u3YfDu7bJacPQMD[...]' },
  { id: 6, title: 'Real Flight Simulator', genre: 'simulator', path: 'Games/RFS.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRitjB3E8W0JDsmXv8Y3MDUdSRuKVqbQQG63dGX3mkNNg&s=1[...]' },
  { id: 7, title: 'Slope', genre: 'action', path: 'Games/Slope.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkrvwXmhXpn8cnl3DMr54X1FdOt3qb-g2A3yOh8Pn-xw&s=10' },
  { id: 8, title: 'Slope 2 Player', genre: 'action', path: 'Games/Slope 2 Player.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCIyOlCeQ_dhbh7Q0gL2jZJ0tkhFSc0aOJhO4EowcZHw&s[...]' },
  { id: 9, title: 'Slope 3', genre: 'action', path: 'Games/Slope3.html', thumb: 'https://slopegame.net/data/image/game/slope-3.jpg' },
  { id: 10, title: 'Survivor.io', genre: 'iogame', path: 'Games/Survivor.io.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvuruXdzy2W6gxRCsvJUmSOnqOC--IASAyZFsRmnakQA&s=10' },
  { id: 11, title: 'GTA Vice City', genre: 'action', path: 'Games/GTA Vice City.html', thumb: 'https://m.media-amazon.com/images/I/81ZbKIAivOL._AC_UF1000,1000_QL80_.jpg' },
  { id: 12, title: 'GTA Ⅲ', genre: 'action', path: 'Games/Grand Theft Auto 3.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2Rc[...]' },
  { id: 12, title: 'Paper.io', genre: 'iogame', path: 'Games/Paperio.html', thumb: 'https://paperio3d.org//data/image/game/paper-io-favicon.jpg' },
  { id: 13, title: 'Cookie Clicker', genre: 'casual', path: 'Games/CookieClicker.html', thumb: 'https://g.hebi.gg/cookie-clicker/cookie-clicker.jpg' },
  { id: 14, title: 'UnderTale', genre: 'casual', path: 'Games/Undertale.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg50zBrs6KuLnjGh0HoUCeBRySQtb_XBbUy_a0glzDV6mE6_sVVGSbS[...]' },
  { id: 15, title: 'Slither.io', genre: 'iogame', path: 'Games/Slither.io.html', thumb: 'https://imgs.crazygames.com/games/slitherio/cover-1587331280441.png?format=auto&quality=100&metadata=none&w[...]' },
  { id: 16, title: 'Block Blast', genre: 'casual', path: 'Games/Block Blast.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RSHB0[...]' },
  { id: 17, title: 'R.E.P.O', genre: 'action', path: 'Games/REPO.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDRgAxCe4WV_w3YhvKJxUmZn7hV_8yHmGulR1MXsoNqQ&s=10' },
  { id: 18, title: 'Snow.io', genre: 'iogame', path: 'Games/Snow.io.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtBX44GQvtdN4XRC-WirHMgiexZD_Zb-Hjh9iESyvGTw&s=10' },
  { id: 19, title: 'Snowride', genre: 'casual', path: 'Games/Snowride.html', thumb: 'https://imgs.crazygames.com/snow-rider-3d_16x9/20260120063434/snow-rider-3d_16x9-cover?metadata=none&quality=60[...]' },
  { id: 20, title: 'ちいかわパズル', genre: 'puzzle', path: 'Games/Chikawa.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbLUytF6Ea310R05pGmYL_icBYC5kdC2D7ehYNpkGSuA&[...]' },
  { id: 21, title: "Burnin' Rubber 5 XS", genre: 'racing', path: "Games/Burnin' Rubber 5 XS.html", thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLs9JpAgQXiieoPlVjNehQoQwgEgnRnSOju[...]' },
  { id: 22, title: 'Agar.io', genre: 'iogame', path: 'Games/Agar.io.html', thumb: 'https://agaronline.io//data/image/game/f6bd63ca150f0bf49c9dd61bae254c33_fgraphic.png' },
  { id: 23, title: 'MR Racer', genre: 'racing', path: 'Games/Mr.Racer.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4U0F2XZZ9V6jMI2h4f0Y2Y7aWm2J6q5fF&s' },
  { id: 24, title: 'Runner Template', genre: 'casual', path: 'Games/Runner Template.html', thumb: 'https://www.freegames.com/cdn-cgi/image/quality=78,format=auto/thumb/300x300/Driver-Run-3d.jpg' },
  { id: 25, title: 'Granny', genre: 'horror', path: 'Games/Granny.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREm4MwNESkNigVrnPn-ocRdt5NlI2b6VQiY-8JXrMN1A&s' },
  { id: 26, title: 'State.io', genre: 'iogame', path: 'Games/State.io.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4BVOE3RksR0e4Lsi4YqLF2K2bNmqUnt9hZx_OUQtlutQIvjAWbBd1gqc[...]' },
  { id: 27, title: 'Super Liquid Soccer', genre: 'sport', path: 'Games/Super Liquid Soccer.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNYCLhBv8bowjDwLdcqOZM9urPZIy1ZjzxEz[...]' },
  { id: 28, title: 'Parking Fury', genre: 'simulator', path: 'Games/Parking Fury.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh59TjyRGbd0b7XSUeDVTE6IGpMllQn_VVK5rkFT0Y-w&s[...]' },
  { id: 29, title: 'TimeShooter 2', genre: 'Shooting', path: 'Games/TimeShooter 2.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyL30bra8s6xhPNxHPwWhBYDoDkd7ZFMaV1jH18IUqIA&[...]' },
  { id: 30, title: 'TimeShooter 1', genre: 'Shooting', path: 'Games/Time Shooter 1.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzUR[...]' },
  { id: 31, title: 'Hole.io', genre: 'iogame', path: 'Games/Hole.io.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGCS_7Hoewind2my5HJd8DaPXtU1XlofdNzab-kngYMw&s=10' },
  { id: 32, title: 'CrazyCars', genre: 'racing', path: 'Games/CrazyCars.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RXAVx_Bjx[...]' },
  { id: 33, title: "Papa's Sushiria", genre: 'simulator', path: "Games/Papa's Sushiria.html", thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSX0C7Ua1fyQ0_lfxvj2OByX8rMVtiPpxfKoiPLU[...]' },
  { id: 34, title: 'StickMan Hook', genre: 'casual', path: 'Games/StickMan Hook.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjAUNqN9OmKR5zszw3837jCF7jPUgcz2lPEPLdfuR-Rg&s=[...]' },
  { id: 35, title: 'Count Control', genre: 'casual', path: 'Games/Count Masters_ Stickman Gamesindex.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9dFS2tkxmyYo-Y-G39ebFP9Ys[...]' },
  { id: 36, title: 'Level Devil', genre: 'casual', path: 'Games/LevelDevil.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTArhNxJlGnHOJe0rdJ6H3eK34DP7ZFboC5IdBtbCnB9A&s=10' },
  { id: 37, title: 'Rally Point', genre: 'racing', path: 'Games/RallyPoint.html', thumb: 'https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=94,height=94,fit=cover,f=auto/5fff9b2f-5721-42d2-[...]' },
  { id: 38, title: 'Smash Karts', genre: 'racing', path: 'Games/Smash Karts.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RXBV1[...]' },
  { id: 39, title: 'Super Star Car', genre: 'racing', path: 'Games/Super Star Car.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV[...]' },
  { id: 40, title: 'AquaPark.io', genre: 'iogame', path: 'Games/Aquapark.io', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RQBlV_Bjx[...]' },
  { id: 41, title: 'FIFA 10', genre: 'sport', path: 'Games/FIFA 10.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RSClt_BjxQ.png' },
  { id: 42, title: 'FIFA 11', genre: 'sport', path: 'Games/FIFA 11.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RSClh_BjxQ.png' },
  { id: 43, title: 'Granny2', genre: 'horror', path: 'Games/Granny 2.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RVAFh_BjxQ.png' },
  { id: 44, title: 'Speed Stars', genre: 'sport', path: 'Games/Speed Stars.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RWBFt_BjxQ.png' },
  { id: 45, title: 'Fortzone Battle Royale', genre: 'Shooting', path: 'Games/Fortzone Battle Royale.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4F[...]' },
  { id: 46, title: 'Rocket Goal.io', genre: 'iogame', path: 'Games/Rocket Goal.io.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2R[...]' },
  { id: 47, title: '1v1.lol', genre: 'Shooting', path: 'Games/1v1.lol.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RRCkMhGDU.png' },
  { id: 48, title: 'A Small World Cup', genre: 'sport', path: 'Games/A Small World Cup.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFz[...]' },
  { id: 49, title: 'CG FC 25', genre: 'sport', path: 'Games/CG FC 25.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RRBF5_BjxQ.png' },
  { id: 50, title: 'Super Hot', genre: 'Shooting', path: 'Games/Superhot.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RWAV5_BjxQ[...]' },
  { id: 51, title: 'Scrap Metal 3', genre: 'racing', path: 'Games/Scrap Metal 3.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RVC[...]' },
  { id: 52, title: 'Crush Cars 3D', genre: 'racing', path: 'Games/Crush Cars 3D.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RXC[...]' },
  { id: 52, title: 'Slowroads', genre: 'racing', path: 'Games/slowroads.html', thumb: 'https://truffled.lol/png/games/slow.webp' },
  { id: 53, title: 'Subway Surfers', genre: 'casual', path: 'Games/subway-surfers.html', thumb: 'https://truffled.lol/png/games/sub.webp' },
  { id: 53, title: 'Granny 3', genre: 'horror', path: 'Games/Granny 3.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RcB19_BjxQ.png' }
];

/* 手動キュレーション設定。人気ゲームは自動選定せず、ここにIDを指定する。
 * ゲームを複数の特集に表示する場合は additionalSections にID配列を追加するゾ〜
 */
const sectionConfig = {
  popularGameIds: [],
  additionalSections: {
  }
};

const sectionLabels = {
  action: 'アクション', racing: 'レーシング', casual: 'カジュアル',
  simulator: 'シミュレーター', Simulator: 'シミュレーター', iogame: 'ioゲーム',
  puzzle: 'パズル', horror: 'ホラー', sport: 'スポーツ', Shooting: 'シューティング'
};
const sectionOrder = ['action', 'racing', 'casual', 'iogame', 'horror', 'sport', 'simulator', 'puzzle', 'Shooting'];
const container = document.getElementById('allGamesContainer');
const search = document.getElementById('searchInput');
const emptyState = document.getElementById('noResults');
const categoryButtons = [...document.querySelectorAll('.category-btn')];
let activeGenre = 'all';

function labelFor(genre) {
  return sectionLabels[genre] || 'その他';
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}
function gameCard(game) {
  const title = escapeHTML(game.title);
  const path = escapeHTML(game.path);
  const thumb = escapeHTML(game.thumb);
  return `<a href="${path}" class="game-card" target="_blank" rel="noopener noreferrer" aria-label="${title}をプレイ">
    <div class="game-thumbnail" style="background-image:url('${thumb}')"></div>
    <div class="game-info"><h3 class="game-title">${title}</h3><span class="game-genre">${escapeHTML(labelFor(game.genre))}</span>
      <span class="card-open" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7L8 5Z"/></svg></span>
    </div></a>`;
}
a-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></span>
    </div></a>`;
}
function renderSection(id, title, sectionGames, options = {}) {
  const empty = options.empty ? `<p class="section-empty">人気ゲームはまだ選ばれていません。</p>` : '';
  if (!sectionGames.length && !options.empty) return '';
  return `<section class="game-section ${options.featured ? 'popular-section' : ''}" aria-label="${escapeHTML(title)}">
    <div class="section-heading"><h2>${escapeHTML(title)}</h2><span class="section-count">${sectionGames.length}</span></div>
    ${sectionGames.length ? `<div class="games-grid">${sectionGames.map(gameCard).join('')}</div>` : empty}
  </section>`;
}
function renderGames() {
  const term = search.value.trim().toLocaleLowerCase('ja');
  const matches = games.filter((game) => {
    const genreMatch = activeGenre === 'all' || game.genre.toLowerCase() === activeGenre.toLowerCase();
    const textMatch = !term || `${game.title} ${labelFor(game.genre)}`.toLocaleLowerCase('ja').includes(term);
    return genreMatch && textMatch;
  });
  if (term || activeGenre !== 'all') {
    container.innerHTML = matches.length ? renderSection('results', activeGenre === 'all' ? '検索結果' : labelFor(activeGenre), matches) : '';
    emptyState.hidden = matches.length > 0;
    return;
  }
  emptyState.hidden = true;
  const popular = matches.filter((game) => sectionConfig.popularGameIds.includes(game.id));
  const sections = [renderSection('popular', '人気ゲーム', popular, { featured: true, empty: true })];
  const genresInList = [...new Set(matches.map((game) => game.genre))].sort((a, b) => {
    const aIndex = sectionOrder.indexOf(a);
    const bIndex = sectionOrder.indexOf(b);
    return (aIndex < 0 ? 99 : aIndex) - (bIndex < 0 ? 99 : bIndex);
  });
  genresInList.forEach((genre) => {
    sections.push(renderSection(genre, labelFor(genre), matches.filter((game) => game.genre === genre)));
  });
  const extras = new Map();
  Object.entries(sectionConfig.additionalSections).forEach(([gameId, sectionIds]) => {
    const game = matches.find((entry) => String(entry.id) === String(gameId));
    if (!game) return;
    sectionIds.forEach((sectionId) => {
      if (sectionId === 'popular') return;
      if (!extras.has(sectionId)) extras.set(sectionId, []);
      if (!extras.get(sectionId).some((entry) => entry.path === game.path)) extras.get(sectionId).push(game);
    });
  });
  extras.forEach((sectionGames, sectionId) => sections.push(renderSection(sectionId, sectionId, sectionGames)));
  container.innerHTML = sections.join('');
}

search.addEventListener('input', renderGames);
categoryButtons.forEach((button) => button.addEventListener('click', () => {
  activeGenre = button.dataset.genre;
  categoryButtons.forEach((entry) => {
    const selected = entry === button;
    entry.classList.toggle('active', selected);
    entry.setAttribute('aria-pressed', String(selected));
  });
  renderGames();
}));

document.getElementById('menuToggle').addEventListener('click', (event) => {
  const collapsed = document.body.classList.toggle('sidebar-collapsed');
  event.currentTarget.setAttribute('aria-expanded', String(!collapsed));
});
renderGames();
