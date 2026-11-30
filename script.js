// ゲームカード内の再生アイコンを Google Material Symbols のパスに変更し、アクセント色を適用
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
