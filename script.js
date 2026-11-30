
// =====================================================
// Play Off! - Game System
// =====================================================

const sectionConfig = {
  popularGamePaths: [
    'Games/Brawl Simulator 3D.html',
    'Games/Mr.Racer.html',
    'Games/subway-surfers.html',
    'Games/Super Star Car.html'
  ],

  additionalSections: {
    // 'Games/Example.html': ['おすすめ', '特集']
  }
};

// =====================================================
// GAME DATA
// =====================================================

const games = [
  { id: 1, title: 'Brawl Stars 3D', genre: 'action', path: 'Games/Brawl Simulator 3D.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RTB1h_BjxQ.png' },
  { id: 2, title: 'Drift Hunters', genre: 'racing', path: 'Games/Drift Hunters.html', thumb: 'https://imgs.crazygames.com/games/drift-hunters/cover-1656950639575.png?metadata=none&quality=100&width=1200&height=630&fit=crop' },
  { id: 3, title: 'Geometry Dash', genre: 'action', path: 'Games/Geometry Dash.html', thumb: 'https://imgs.crazygames.com/games/geometry-dash-online/cover_16x9-1732744370399.png?metadata=none&quality=60&height=7089' },
  { id: 4, title: 'Madalin Stunt Cars 2', genre: 'racing', path: 'Games/Madalin Stunt Cars 2.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNO5-ZGXM41qjQ_UwUKrS35OyZrHkyiFTr4rGHHO-HUQ&s=10' },
  { id: 5, title: 'Madalin Stunt Cars 3', genre: 'racing', path: 'Games/Madalin Stunt Cars 3.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSllDuVPEWFXX8xdCdDT5u3YfDu7bJacPQMDdrvEcRIMA&s=10' },
  { id: 6, title: 'Real Flight Simulator', genre: 'simulator', path: 'Games/RFS.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRitjB3E8W0JDsmXv8Y3MDUdSRuKVqbQQG63dGX3mkNNg&s=10' },
  { id: 7, title: 'Slope', genre: 'action', path: 'Games/Slope.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkrvwXmhXpn8cnl3DMr54X1FdOt3qb-g2A3yOh8Pn-xw&s=10' },
  { id: 8, title: 'Slope 2 Player', genre: 'action', path: 'Games/Slope 2 Player.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCIyOlCeQ_dhbh7Q0gL2jZJ0tkhFSc0aOJhO4EowcZHw&s' },
  { id: 9, title: 'Slope 3', genre: 'action', path: 'Games/Slope3.html', thumb: 'https://slopegame.net/data/image/game/slope-3.jpg' },
  { id: 10, title: 'Survivor.io', genre: 'iogame', path: 'Games/Survivor.io.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvuruXdzy2W6gxRCsvJUmSOnqOC--IASAyZFsRmnakQA&s=10' },
  { id: 11, title: 'GTA Vice City', genre: 'action', path: 'Games/GTA Vice City.html', thumb: 'https://m.media-amazon.com/images/I/81ZbKIAivOL._AC_UF1000,1000_QL80_.jpg' },
  { id: 12, title: 'GTA Ⅲ', genre: 'action', path: 'Games/Grand Theft Auto 3.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RcB1x_BjxQ.png' },
  { id: 13, title: 'Paper.io', genre: 'iogame', path: 'Games/Paperio.html', thumb: 'https://paperio3d.org//data/image/game/paper-io-favicon.jpg' },
  { id: 14, title: 'Cookie Clicker', genre: 'casual', path: 'Games/CookieClicker.html', thumb: 'https://g.hebi.gg/cookie-clicker/cookie-clicker.jpg' },
  { id: 15, title: 'UnderTale', genre: 'casual', path: 'Games/Undertale.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg50zBrs6KuLnjGh0HoUCeBRySQtb_XBbUy_a0glzDV6mE6_sVVGSbSr3N&s=10' },
  { id: 16, title: 'Slither.io', genre: 'iogame', path: 'Games/Slither.io.html', thumb: 'https://imgs.crazygames.com/games/slitherio/cover-1587331280441.png?format=auto&quality=100&metadata=none&width=1200' },
  { id: 17, title: 'Block Blast', genre: ['casual', 'puzzle'], path: 'Games/Block Blast.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RSHB0_EQ.png' },
  { id: 18, title: 'R.E.P.O', genre: 'action', path: 'Games/REPO.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDRgAxCe4WV_w3YhvKJxUmZn7hV_8yHmGulR1MXsoNqQ&s=10' },
  { id: 19, title: 'Snow.io', genre: 'iogame', path: 'Games/Snow.io.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtBX44GQvtdN4XRC-WirHMgiexZD_Zb-Hjh9iESyvGTw&s=10' },
  { id: 20, title: 'Snowride', genre: 'casual', path: 'Games/Snowride.html', thumb: 'https://imgs.crazygames.com/snow-rider-3d_16x9/20260120063434/snow-rider-3d_16x9-cover?metadata=none&quality=60&height=6212' },
  { id: 21, title: 'ちいかわパズル', genre: 'puzzle', path: 'Games/Chikawa.html', thumb: 'https://chiikawapuzzlegame.app/images/games/chiikawa-puzzle.png' },
  { id: 22, title: "Burnin' Rubber 5 XS", genre: 'racing', path: "Games/Burnin' Rubber 5 XS.html", thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLs9JpAgQXiieoPlVjNehQoQwgEgnRnSOjuc4VQvIa3g&s=10' },
  { id: 23, title: 'Agar.io', genre: 'iogame', path: 'Games/Agar.io.html', thumb: 'https://agaronline.io//data/image/game/f6bd63ca150f0bf49c9dd61bae254c33_fgraphic.png' },
  { id: 24, title: 'MR Racer', genre: 'racing', path: 'Games/Mr.Racer.html', thumb: 'https://imgs.crazygames.com/mr-racer---car-racing_16x9/20250829075007/mr-racer---car-racing_16x9-cover?metadata=none&quality=60&height=5894' },
  { id: 25, title: 'Runner Template', genre: 'casual', path: 'Games/Runner Template.html', thumb: 'https://www.freegames.com/cdn-cgi/image/quality=78,format=auto/thumb/300x300/Driver-Run-3d.jpg' },
  { id: 26, title: 'Granny', genre: 'horror', path: 'Games/Granny.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREm4MwNESkNigVrnPn-ocRdt5NlI2b6VQiY-8JXrMN1A&s' },
  { id: 27, title: 'State.io', genre: 'iogame', path: 'Games/State.io.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4BVOE3RksR0e4Lsi4YqLF2K2bNmqUnt9hZx_OUQtlutQIvjAWbBd1gqc&s=10' },
  { id: 28, title: 'Super Liquid Soccer', genre: 'sport', path: 'Games/Super Liquid Soccer.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNYCLhBv8bowjDwLdcqOZM9urPZIy1ZjzxEzNaPOZvyg&s=10' },
  { id: 29, title: 'Parking Fury', genre: 'simulator', path: 'Games/Parking Fury.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh59TjyRGbd0b7XSUeDVTE6IGpMllQn_VVK5rkFT0Y-w&s' },
  { id: 30, title: 'TimeShooter 2', genre: 'Shooting', path: 'Games/TimeShooter 2.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyL30bra8s6xhPNxHPwWhBYDoDkd7ZFMaV1jH18IUqIA&s=10' },
  { id: 31, title: 'TimeShooter 1', genre: 'Shooting', path: 'Games/Time Shooter 1.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RVC1R_BjxQ.png' },
  { id: 32, title: 'Hole.io', genre: 'iogame', path: 'Games/Hole.io.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGCS_7Hoewind2my5HJd8DaPXtU1XlofdNzab-kngYMw&s=10' },
  { id: 33, title: 'CrazyCars', genre: 'racing', path: 'Games/CrazyCars.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RXAVx_BjxQ.png' },
  { id: 34, title: "Papa's Sushiria", genre: 'simulator', path: "Games/Papa's Sushiria.html", thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSX0C7Ua1fyQ0_lfxvj2OByX8rMVtiPpxfKoiPLUPljA&s=10' },
  { id: 35, title: 'StickMan Hook', genre: 'casual', path: 'Games/StickMan Hook.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjAUNqN9OmKR5zszw3837jCF7jPUgcz2lPEPLdfuR-Rg&s=10' },
  { id: 36, title: 'Count Control', genre: 'casual', path: 'Games/Count Masters_ Stickman Gamesindex.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9dFS2tkxmyYo-Y-G39ebFP9YsXH3j3hN5cJZR8D6poA&s' },
  { id: 37, title: 'Level Devil', genre: 'casual', path: 'Games/LevelDevil.html', thumb: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTArhNxJlGnHOJe0rdJ6H3eK34DP7ZFboC5IdBtbCnB9A&s=10' },
  { id: 38, title: 'Rally Point', genre: 'racing', path: 'Games/RallyPoint.html', thumb: 'https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=94,height=94,fit=cover,f=auto/5fff9b2f-5721-42d2-8df8-bee022e77f15/rally-point-5-logo.png' },
  { id: 39, title: 'Smash Karts', genre: 'racing', path: 'Games/Smash Karts.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RXBV1_BjxQ.png' },
  { id: 40, title: 'Super Star Car', genre: 'racing', path: 'Games/Super Star Car.html', thumb: 'https://imgs.crazygames.com/super-star-car_16x9/20260318150415/super-star-car_16x9-cover?metadata=none&quality=60&height=5751' },
  { id: 41, title: 'AquaPark.io', genre: 'iogame', path: 'Games/Aquapark.io.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RQBlV_BjxQ.png' },
  { id: 42, title: 'FIFA 10', genre: 'sport', path: 'Games/FIFA 10.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RSClt_BjxQ.png' },
  { id: 43, title: 'FIFA 11', genre: 'sport', path: 'Games/FIFA 11.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RSClh_BjxQ.png' },
  { id: 44, title: 'Granny2', genre: 'horror', path: 'Games/Granny 2.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RVAFh_BjxQ.png' },
  { id: 45, title: 'Speed Stars', genre: 'sport', path: 'Games/Speed Stars.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RWBFt_BjxQ.png' },
  { id: 46, title: 'Fortzone Battle Royale', genre: 'Shooting', path: 'Games/Fortzone Battle Royale.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RVAF1_BjxQ.png' },
  { id: 47, title: 'Rocket Goal.io', genre: 'iogame', path: 'Games/Rocket Goal.io.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RcAl1_BjxQ.png' },
  { id: 48, title: '1v1.lol', genre: 'Shooting', path: 'Games/1v1.lol.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RRCkMhGDU.png' },
  { id: 49, title: 'A Small World Cup', genre: 'sport', path: 'Games/A Small World Cup.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RQAVh_BjxQ.png' },
  { id: 50, title: 'CG FC 25', genre: 'sport', path: 'Games/CG FC 25.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RRBF5_BjxQ.png' },
  { id: 51, title: 'Super Hot', genre: 'Shooting', path: 'Games/Superhot.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RWAV5_BjxQ.png' },
  { id: 52, title: 'Scrap Metal 3', genre: 'racing', path: 'Games/Scrap Metal 3.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RVClV_BjxQ.png' },
  { id: 53, title: 'Crush Cars 3D', genre: 'racing', path: 'Games/Crush Cars 3D.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RXCl5_BjxQ.png' },
  { id: 54, title: 'Slowroads', genre: 'racing', path: 'Games/slowroads.html', thumb: 'https://truffled.lol/png/games/slow.webp' },
  { id: 55, title: 'Subway Surfers', genre: 'casual', path: 'Games/subway-surfers.html', thumb: 'https://truffled.lol/png/games/sub.webp' },
  { id: 56, title: 'Highway Racer', genre: 'racing', path: 'Games/Highway Racer.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RRBFp_BjxQ.png' },
  { id: 57, title: 'Highway Racer2', genre: 'racing', path: 'Games/Highway Racer 2.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RdAEMhGDU.png' },
  { id: 58, title: 'Highway Racer 2 REMASTERED', genre: 'racing', path: 'Games/Highway Racer 2 REMASTERED.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RRBFV_BjxQ.png' },
  { id: 59, title: 'JustFall.lol', genre: 'casual', path: 'Games/JustFall.lol.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RXBFh_BjxQ.png' },
  { id: 60, title: 'Traffic Racer', genre: 'racing', path: 'Games/Traffic Racer.html', thumb: 'https://gn-math.dev/s/EE0_FEFXflkgVgdiHT0MUT4GRx40BDFYHjgfOgwXKAtfQjcEN1ISORMnFlw4Fx0OPgA3RQNjFzURV2RTAlp_BjxQ.png' }
];

// =====================================================
// GENRE SETTINGS
// =====================================================

const genreLabels = {
  action: 'アクション',
  racing: 'レーシング',
  casual: 'カジュアル',
  simulator: 'シミュレーター',
  iogame: 'ioゲーム',
  puzzle: 'パズル',
  horror: 'ホラー',
  sport: 'スポーツ',
  shooting: 'シューティング'
};

const genreOrder = [
  'action',
  'racing',
  'casual',
  'iogame',
  'horror',
  'sport',
  'simulator',
  'puzzle',
  'shooting'
];

// =====================================================
// DOM ELEMENTS
// =====================================================

const container = document.getElementById('allGamesContainer');
const searchInput = document.getElementById('searchInput');
const noResults = document.getElementById('noResults');
const categoryButtons = [...document.querySelectorAll('.category-btn')];

let activeGenre = 'all';
let currentGame = null;
let playerScreen = null;
let gameFrame = null;

// =====================================================
// UTILITY
// =====================================================

function getGameGenres(game) {
  const genres = Array.isArray(game.genre)
    ? game.genre
    : [game.genre];

  return [...new Set(
    genres
      .map(genre => String(genre || '').toLowerCase().trim())
      .filter(Boolean)
  )];
}

function getGenreLabel(genre) {
  const normalized = String(genre || '').toLowerCase();
  return genreLabels[normalized] || 'その他';
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[char]);
}

// =====================================================
// PLAYER CSS
// =====================================================

function injectPlayerStyles() {
  if (document.getElementById('playoff-player-styles')) return;

  const style = document.createElement('style');
  style.id = 'playoff-player-styles';

  style.textContent = `
    .po-player {
      position: fixed;
      inset: 0;
      z-index: 999999;
      display: flex;
      flex-direction: column;
      background: #101116;
      color: #f5f5f7;
      font-family: Arial, sans-serif;
      overflow: auto;
    }

    .po-player * {
      box-sizing: border-box;
    }

    .po-topbar {
      height: 64px;
      min-height: 64px;
      display: flex;
      align-items: center;
      gap: 18px;
      padding: 0 22px;
      background: #191a21;
      border-bottom: 1px solid #292a32;
    }

    .po-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 21px;
      font-weight: 900;
      letter-spacing: -.7px;
      white-space: nowrap;
    }

    .po-brand-mark {
      width: 34px;
      height: 34px;
      display: grid;
      place-items: center;
      border-radius: 10px;
      background: #7657ef;
      color: white;
      font-size: 19px;
    }

    .po-top-title {
      flex: 1;
      min-width: 0;
      text-align: center;
      font-size: 14px;
      color: #aeb0bd;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .po-back {
      border: 0;
      background: #292a34;
      color: white;
      border-radius: 9px;
      padding: 10px 15px;
      cursor: pointer;
      font-weight: 700;
    }

    .po-back:hover,
    .po-tool:hover {
      background: #3a3b48;
    }

    .po-player-body {
      flex: 1;
      min-height: 0;
      display: grid;
      grid-template-columns: 64px minmax(0, 1fr) 330px;
    }

    .po-rail {
      background: #15161d;
      border-right: 1px solid #292a32;
      display: flex;
      align-items: center;
      flex-direction: column;
      gap: 9px;
      padding: 17px 0;
    }

    .po-rail-item {
      width: 42px;
      height: 42px;
      display: grid;
      place-items: center;
      border-radius: 12px;
      color: #8b79ff;
      background: transparent;
      font-size: 20px;
      text-decoration: none;
      border: 0;
      cursor: pointer;
    }

    .po-rail-item:hover {
      background: #292637;
    }

    .po-main {
      min-width: 0;
      padding: 15px;
      overflow: auto;
    }

    .po-game-wrap {
      width: 100%;
      height: min(62vh, 650px);
      min-height: 300px;
      position: relative;
      background: #050505;
      border-radius: 5px;
      overflow: hidden;
    }

    .po-game-frame {
      display: block;
      width: 100%;
      height: 100%;
      border: 0;
      background: #050505;
    }

    .po-game-loading {
      position: absolute;
      inset: 0;
      z-index: 2;
      display: grid;
      place-items: center;
      background: #090a0e;
      color: #aaa;
      font-size: 14px;
      pointer-events: none;
      transition: opacity .25s;
    }

    .po-game-loading.hidden {
      opacity: 0;
    }

    .po-game-info {
      min-height: 58px;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 9px 12px;
      margin-top: 7px;
      background: #1a1b22;
      border-radius: 0 0 6px 6px;
    }

    .po-game-icon {
      width: 34px;
      height: 34px;
      border-radius: 9px;
      object-fit: cover;
      background: #30313a;
    }

    .po-game-name {
      flex: 1;
      min-width: 0;
      font-size: 16px;
      font-weight: 800;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .po-tools {
      display: flex;
      align-items: center;
      gap: 7px;
    }

    .po-tool {
      width: 39px;
      height: 39px;
      display: grid;
      place-items: center;
      border: 0;
      border-radius: 50%;
      background: #292a33;
      color: white;
      font-size: 17px;
      cursor: pointer;
    }

    .po-tool-full {
      background: #7557ec;
    }

    .po-tool-full:hover {
      background: #886eff;
    }

    .po-recommend {
      background: #17181f;
      border-left: 1px solid #292a32;
      padding: 20px 15px;
      overflow-y: auto;
    }

    .po-recommend-title {
      margin: 0 0 15px;
      font-size: 17px;
      font-weight: 800;
    }

    .po-recommend-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 11px;
    }

    .po-recommend-card {
      min-width: 0;
      padding: 0;
      overflow: hidden;
      text-align: left;
      border: 1px solid #30313a;
      border-radius: 10px;
      background: #22232c;
      color: white;
      cursor: pointer;
    }

    .po-recommend-card:hover {
      border-color: #8a72ff;
      transform: translateY(-2px);
    }

    .po-recommend-card img,
    .po-recommend-placeholder {
      display: block;
      width: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
      background: #30313a;
    }

    .po-recommend-placeholder {
      display: grid;
      place-items: center;
      font-size: 24px;
      font-weight: 900;
      color: #aaa;
    }

    .po-recommend-name {
      display: block;
      padding: 8px;
      font-size: 12px;
      line-height: 1.4;
      font-weight: 700;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .po-no-recommend {
      color: #8d8f9b;
      font-size: 13px;
    }

    @media (max-width: 950px) {
      .po-player-body {
        grid-template-columns: 52px minmax(0, 1fr);
      }

      .po-recommend {
        grid-column: 2;
        border-left: 0;
        border-top: 1px solid #292a32;
      }

      .po-recommend-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }

      .po-game-wrap {
        height: 58vh;
      }
    }

    @media (max-width: 600px) {
      .po-topbar {
        height: 55px;
        min-height: 55px;
        padding: 0 10px;
        gap: 8px;
      }

      .po-brand {
        font-size: 16px;
      }

      .po-brand-mark {
        width: 29px;
        height: 29px;
      }

      .po-top-title {
        display: none;
      }

      .po-back {
        margin-left: auto;
        padding: 9px 11px;
      }

      .po-player-body {
        grid-template-columns: 42px minmax(0, 1fr);
      }

      .po-rail {
        gap: 7px;
        padding-top: 12px;
      }

      .po-rail-item {
        width: 34px;
        height: 34px;
      }

      .po-main {
        padding: 7px;
      }

      .po-game-wrap {
        height: 48vh;
        min-height: 230px;
      }

      .po-game-info {
        flex-wrap: wrap;
      }

      .po-game-name {
        font-size: 14px;
      }

      .po-tools {
        width: 100%;
        justify-content: flex-end;
      }

      .po-recommend {
        padding: 14px 9px;
      }

      .po-recommend-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .po-player:fullscreen {
      width: 100%;
      height: 100%;
      overflow: auto;
    }

    .po-game-wrap:fullscreen {
      width: 100%;
      height: 100%;
      min-height: 100%;
      border-radius: 0;
    }

    .po-game-wrap:fullscreen .po-game-frame {
      width: 100%;
      height: 100%;
    }
  `;

  document.head.appendChild(style);
}

// =====================================================
// PLAYER SCREEN
// =====================================================

function openGame(game) {
  if (!game || !game.path) return;

  currentGame = game;

  injectPlayerStyles();

  if (playerScreen) {
    playerScreen.remove();
  }

  const screen = document.createElement('div');
  screen.className = 'po-player';
  screen.id = 'playoffPlayer';

  const genres = getGameGenres(game)
    .map(getGenreLabel)
    .join(' / ');

  screen.innerHTML = `
    <header class="po-topbar">
      <div class="po-brand">
        <span class="po-brand-mark">P</span>
        <span>Play Off!</span>
      </div>

      <div class="po-top-title">
        ${escapeHTML(game.title)}
      </div>

      <button class="po-back" type="button" data-action="back">
        ← ゲーム一覧へ
      </button>
    </header>

    <div class="po-player-body">

      <nav class="po-rail">
        <button class="po-rail-item" type="button" title="ホーム" data-action="back">⌂</button>
        <button class="po-rail-item" type="button" title="アクション" data-genre="action">◈</button>
        <button class="po-rail-item" type="button" title="レーシング" data-genre="racing">⌁</button>
        <button class="po-rail-item" type="button" title="カジュアル" data-genre="casual">✦</button>
        <button class="po-rail-item" type="button" title="ioゲーム" data-genre="iogame">◎</button>
        <button class="po-rail-item" type="button" title="スポーツ" data-genre="sport">⚽</button>
      </nav>

      <main class="po-main">

        <div class="po-game-wrap" id="poGameWrap">
          <div class="po-game-loading" id="poGameLoading">
            ゲームを読み込み中...
          </div>

          <iframe
            class="po-game-frame"
            id="poGameFrame"
            src="${escapeHTML(game.path)}"
            title="${escapeHTML(game.title)}"
            allow="autoplay; fullscreen; gamepad; accelerometer; gyroscope; pointer-lock"
            allowfullscreen
            loading="eager"
          ></iframe>
        </div>

        <div class="po-game-info">
          ${
            game.thumb
              ? `<img class="po-game-icon" src="${escapeHTML(game.thumb)}" alt="" onerror="this.style.display='none'">`
              : ''
          }

          <div class="po-game-name">
            ${escapeHTML(game.title)}
          </div>

          <div class="po-tools">
            <button class="po-tool" type="button" title="再読み込み" data-action="reload">
              ↻
            </button>

            <button class="po-tool" type="button" title="新しいタブで開く" data-action="newtab">
              ↗
            </button>

            <button class="po-tool po-tool-full" type="button" title="全画面表示" data-action="fullscreen">
              ⛶
            </button>
          </div>
        </div>

      </main>

      <aside class="po-recommend">
        <h2 class="po-recommend-title">次に遊ぶ</h2>
        <div class="po-recommend-grid" id="poRecommendGrid"></div>
      </aside>

    </div>
  `;

  document.body.appendChild(screen);
  playerScreen = screen;

  gameFrame = screen.querySelector('#poGameFrame');

  const loading = screen.querySelector('#poGameLoading');

  gameFrame.addEventListener('load', () => {
    loading.classList.add('hidden');
  });

  renderRecommendations(game);

  // ボタン操作
  screen.addEventListener('click', (event) => {
    const actionButton = event.target.closest('[data-action]');
    const genreButton = event.target.closest('[data-genre]');
    const recommendation = event.target.closest('[data-game-path]');

    if (actionButton) {
      const action = actionButton.dataset.action;

      if (action === 'back') {
        closeGame();
      }

      if (action === 'reload') {
        reloadGame();
      }

      if (action === 'newtab') {
        window.open(game.path, '_blank', 'noopener,noreferrer');
      }

      if (action === 'fullscreen') {
        toggleGameFullscreen();
      }
    }

    if (genreButton) {
      const genre = genreButton.dataset.genre;
      closeGame();

      activeGenre = genre;

      categoryButtons.forEach(button => {
        const selected = button.dataset.genre === genre;
        button.classList.toggle('active', selected);
        button.setAttribute('aria-pressed', String(selected));
      });

      renderGames();

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }

    if (recommendation) {
      const nextGame = games.find(
        item => item.path === recommendation.dataset.gamePath
      );

      if (nextGame) {
        openGame(nextGame);
      }
    }
  });

  document.body.style.overflow = 'hidden';
}

// =====================================================
// RECOMMENDATIONS
// =====================================================

function renderRecommendations(selectedGame) {
  const grid = document.getElementById('poRecommendGrid');
  if (!grid) return;

  const selectedGenres = getGameGenres(selectedGame);

  // 同じジャンルのゲームを優先しておすすめ
  const sameGenre = games.filter(game =>
    game.path !== selectedGame.path &&
    getGameGenres(game).some(genre => selectedGenres.includes(genre))
  );

  const otherGames = games.filter(game =>
    game.path !== selectedGame.path &&
    !sameGenre.some(item => item.path === game.path)
  );

  const recommendations = [...sameGenre, ...otherGames].slice(0, 8);

  grid.replaceChildren();

  recommendations.forEach(game => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'po-recommend-card';
    card.dataset.gamePath = game.path;

    if (game.thumb) {
      const img = document.createElement('img');
      img.src = game.thumb;
      img.alt = '';
      img.loading = 'lazy';

      img.onerror = () => {
        const fallback = document.createElement('div');
        fallback.className = 'po-recommend-placeholder';
        fallback.textContent = [...game.title].slice(0, 2).join('');
        img.replaceWith(fallback);
      };

      card.appendChild(img);
    } else {
      const fallback = document.createElement('div');
      fallback.className = 'po-recommend-placeholder';
      fallback.textContent = [...game.title].slice(0, 2).join('');
      card.appendChild(fallback);
    }

    const name = document.createElement('span');
    name.className = 'po-recommend-name';
    name.textContent = game.title;

    card.appendChild(name);
    grid.appendChild(card);
  });
}

// =====================================================
// CLOSE PLAYER
// =====================================================

function closeGame() {
  if (!playerScreen) return;

  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }

  playerScreen.remove();

  playerScreen = null;
  gameFrame = null;
  currentGame = null;

  document.body.style.overflow = '';

  renderGames();
}

// =====================================================
// RELOAD GAME
// =====================================================

function reloadGame() {
  if (!gameFrame || !currentGame) return;

  const loading = document.getElementById('poGameLoading');

  if (loading) {
    loading.classList.remove('hidden');
  }

  gameFrame.src = currentGame.path;
}

// =====================================================
// FULLSCREEN
// =====================================================

function toggleGameFullscreen() {
  const gameWrap = document.getElementById('poGameWrap');

  if (!gameWrap) return;

  if (document.fullscreenElement) {
    document.exitFullscreen().catch(error => {
      console.warn('全画面表示を終了できませんでした:', error);
    });

    return;
  }

  const target = gameWrap;

  if (target.requestFullscreen) {
    target.requestFullscreen().catch(error => {
      console.warn('全画面表示に対応していません:', error);
    });
  } else if (gameFrame && gameFrame.requestFullscreen) {
    gameFrame.requestFullscreen().catch(error => {
      console.warn('全画面表示に対応していません:', error);
    });
  }
}

// =====================================================
// GAME CARD
// =====================================================

function createGameCard(game) {
  const card = document.createElement('a');

  card.href = game.path;
  card.className = 'game-card';
  card.rel = 'noopener noreferrer';
  card.setAttribute('aria-label', `${game.title}をプレイ`);

  // 通常のリンク移動ではなく、Play Off!内で開く
  card.addEventListener('click', event => {
    event.preventDefault();
    openGame(game);
  });

  const thumbnail = document.createElement('div');
  thumbnail.className = 'game-thumbnail game-thumbnail-fallback';
  thumbnail.setAttribute('aria-hidden', 'true');

  const fallback = document.createElement('span');
  fallback.textContent = [...game.title].slice(0, 2).join('');
  thumbnail.appendChild(fallback);

  if (game.thumb) {
    const img = document.createElement('img');

    img.src = game.thumb;
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';

    img.onerror = () => img.remove();

    thumbnail.appendChild(img);
  }

  const info = document.createElement('div');
  info.className = 'game-info';

  const heading = document.createElement('h3');
  heading.className = 'game-title';
  heading.textContent = game.title;

  const genre = document.createElement('span');
  genre.className = 'game-genre';
  genre.textContent = getGameGenres(game)
    .map(getGenreLabel)
    .join(' / ') || 'その他';

  const open = document.createElement('span');
  open.className = 'card-open';
  open.setAttribute('aria-hidden', 'true');

  open.innerHTML = `
    <svg viewBox="0 0 24 24">
      <path d="M8 5v14l11-7L8 5Z"/>
    </svg>
  `;

  info.append(heading, genre, open);
  card.append(thumbnail, info);

  return card;
}

// =====================================================
// GAME SECTION
// =====================================================

function createSection(title, sectionGames, className = '') {
  if (!sectionGames || sectionGames.length === 0) {
    return null;
  }

  const section = document.createElement('section');
  section.className = `game-section ${className}`.trim();

  const heading = document.createElement('h2');
  heading.className = 'section-title';
  heading.textContent = title;

  const grid = document.createElement('div');
  grid.className = 'games-grid';

  sectionGames.forEach(game => {
    grid.appendChild(createGameCard(game));
  });

  section.append(heading, grid);

  return section;
}

// =====================================================
// RENDER GAMES
// =====================================================

function renderGames() {
  if (!container || !searchInput) {
    console.error('Play Off!: 必要なHTML要素が見つかりません。');
    return;
  }

  const term = searchInput.value
    .trim()
    .toLocaleLowerCase('ja');

  const filtered = games.filter(game => {
    const gameGenres = getGameGenres(game);

    const genreMatch =
      activeGenre === 'all' ||
      gameGenres.includes(activeGenre.toLowerCase());

    const searchText = [
      game.title,
      ...gameGenres.map(getGenreLabel),
      ...gameGenres
    ].join(' ').toLocaleLowerCase('ja');

    const searchMatch =
      !term || searchText.includes(term);

    return genreMatch && searchMatch;
  });

  if (filtered.length === 0) {
    container.replaceChildren();

    if (noResults) {
      noResults.hidden = false;
    }

    return;
  }

  if (noResults) {
    noResults.hidden = true;
  }

  const sections = [];

  // 人気ゲーム
  if (activeGenre === 'all' && !term) {
    const popular = filtered.filter(game =>
      sectionConfig.popularGamePaths.includes(game.path)
    );

    const popularSection = createSection(
      '人気ゲーム',
      popular,
      'popular-section'
    );

    if (popularSection) {
      sections.push(popularSection);
    }
  }

  // ジャンル別
  const genres = [
    ...new Set(
      filtered.flatMap(game => getGameGenres(game))
    )
  ].sort((a, b) => {
    const ai = genreOrder.indexOf(a);
    const bi = genreOrder.indexOf(b);

    return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
  });

  genres.forEach(genre => {
    const genreGames = filtered.filter(game =>
      getGameGenres(game).includes(genre)
    );

    const section = createSection(
      getGenreLabel(genre),
      genreGames
    );

    if (section) {
      sections.push(section);
    }
  });

  // 追加特集
  if (activeGenre === 'all' && !term) {
    const custom = new Map();

    Object.entries(sectionConfig.additionalSections).forEach(
      ([path, names]) => {
        const game = filtered.find(entry => entry.path === path);

        if (!game || !Array.isArray(names)) return;

        names.forEach(name => {
          if (!custom.has(name)) {
            custom.set(name, []);
          }

          const sectionGames = custom.get(name);

          if (!sectionGames.some(entry => entry.path === game.path)) {
            sectionGames.push(game);
          }
        });
      }
    );

    custom.forEach((sectionGames, name) => {
      const section = createSection(name, sectionGames);

      if (section) {
        sections.push(section);
      }
    });
  }

  container.replaceChildren(...sections);
}

// =====================================================
// SEARCH
// =====================================================

if (searchInput) {
  searchInput.addEventListener('input', renderGames);
}

// =====================================================
// CATEGORY BUTTONS
// =====================================================

categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    activeGenre = button.dataset.genre || 'all';

    categoryButtons.forEach(item => {
      const selected = item === button;

      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });

    renderGames();
  });
});

// =====================================================
// SIDEBAR MENU
// =====================================================

const menuToggle = document.getElementById('menuToggle');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const collapsed =
      document.body.classList.toggle('sidebar-collapsed');

    menuToggle.setAttribute(
      'aria-expanded',
      String(!collapsed)
    );
  });
}

// =====================================================
// KEYBOARD
// =====================================================

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && playerScreen && !document.fullscreenElement) {
    closeGame();
  }
});

// =====================================================
// INITIALIZE
// =====================================================

renderGames();
