// Render songs by session onto page
(function(){
  function createSongCard(song){
    return `<div class="song-card" data-id="${song.id}">
      <div class="song-header" data-toggle>
        <h4>${song.title}</h4>
        <div class="flex items-center gap-2">
          <span class="badge ${song.session==='slow'?'badge-slow':song.session==='fast'?'badge-fast':'badge-open'}">${song.session}</span>
          <button aria-label="Expand" class="toggle-btn"><i class="ti ti-chevron-down"></i></button>
        </div>
      </div>
      <div class="song-body" id="lyrics-${song.id}">${song.lyrics}</div>
    </div>`;
  }
  window.ADD_SONGS = function(session, targetId){
    const target = document.getElementById(targetId);
    if(!target || !window.LYRICS_DATA) return;
    const songs = window.LYRICS_DATA.filter(s=> s.session===session);
    target.innerHTML = songs.map(createSongCard).join('');
    target.addEventListener('click', e=>{
      const header = e.target.closest('[data-toggle]');
      if(!header) return;
      const card = header.parentElement; const body = card.querySelector('.song-body');
      body.classList.toggle('open');
      const icon = header.querySelector('i');
      if(icon){ icon.classList.toggle('ti-chevron-down'); icon.classList.toggle('ti-chevron-up'); }
    });
  }
})();
