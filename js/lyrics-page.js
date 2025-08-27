// All lyrics page filtering
(function(){
  const data = window.LYRICS_DATA || [];
  const bySession = { all:data, slow:data.filter(s=>s.session==='slow'), fast:data.filter(s=>s.session==='fast') };
  const filterInput = document.getElementById('lyricsFilter');
  const container = document.getElementById('allLyrics');
  const tabs = document.getElementById('sessionTabs');
  if(!filterInput || !container || !tabs) return;

  // Optional fuzzy search
  const fuse = new Fuse(data,{ keys:['title','lyrics'], threshold:0.35 });
  let activeSession = 'all';

  function highlight(text, q){
    if(!q) return text;
    const pattern = new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig');
    return text.replace(pattern,'<mark style="background:linear-gradient(90deg,var(--accent-primary),var(--accent-light));color:#fff;padding:0 .2em;border-radius:.25em;">$1</mark>');
  }

  function card(song, q){
    const title = highlight(song.title, q);
    return `<div class="song-card">
      <button class="song-fullscreen-trigger" title="Open fullscreen" data-song-id="${song.id}">
        <i class="ti ti-maximize"></i>
      </button>
      <div class="song-header" data-toggle>
        <h4>${title}</h4>
        <div class="flex items-center gap-2">
          <span class="badge ${song.session==='slow'?'badge-slow':'badge-fast'}">${song.session}</span>
          <button aria-label="Expand" class="toggle-btn"><i class="ti ti-chevron-down"></i></button>
        </div>
      </div>
      <div class="song-body">${highlight(song.lyrics,q)}</div>
    </div>`;
  }

  function currentDataset(){
    return activeSession === 'all' ? data : bySession[activeSession];
  }

  function render(){
    const q = filterInput.value.trim();
    let list;
    if(q){
      list = fuse.search(q).map(r=>r.item).filter(s=> activeSession==='all' || s.session===activeSession);
    } else {
      list = currentDataset();
    }
    container.innerHTML = list.map(s=> card(s, q)).join('') || '<p class="text-sm text-gray-500">No matches.</p>';
  }

  // Tabs
  tabs.addEventListener('click', e=>{
    const btn = e.target.closest('.tab-btn');
    if(!btn) return;
    tabs.querySelectorAll('.tab-btn').forEach(b=> b.classList.remove('active'));
    btn.classList.add('active');
    activeSession = btn.dataset.session;
    render();
  });

  filterInput.addEventListener('input', ()=>render());

  container.addEventListener('click', e=>{
    // Handle fullscreen trigger
    const fullscreenBtn = e.target.closest('.song-fullscreen-trigger');
    if(fullscreenBtn) {
      const songId = fullscreenBtn.dataset.songId;
      const song = data.find(s => s.id == songId);
      if(song) openFullscreen(song);
      return;
    }

    // Handle song header toggle
    const header = e.target.closest('[data-toggle]');
    if(!header) return;
    const body = header.parentElement.querySelector('.song-body');
    body.classList.toggle('open');
    const icon = header.querySelector('i');
    if(icon){ icon.classList.toggle('ti-chevron-down'); icon.classList.toggle('ti-chevron-up'); }
  });

  // Fullscreen functionality
  function openFullscreen(song) {
    // Remove existing modal if any
    const existing = document.getElementById('songFullscreen');
    if(existing) existing.remove();

    // Create fullscreen modal
    const modal = document.createElement('div');
    modal.id = 'songFullscreen';
    modal.className = 'song-fullscreen';
    modal.innerHTML = `
      <div class="song-fullscreen-header">
        <h1 class="song-fullscreen-title">${song.title}</h1>
        <button class="song-fullscreen-close" onclick="closeFullscreen()">
          <i class="ti ti-x"></i>
        </button>
      </div>
      <div class="song-fullscreen-content" id="fullscreenLyrics">${song.lyrics}</div>
      <div class="song-fullscreen-controls">
        <button class="font-size-btn" onclick="adjustFontSize(-0.1)">A-</button>
        <button class="font-size-btn" onclick="adjustFontSize(0.1)">A+</button>
        <button class="font-size-btn" onclick="resetFontSize()">Reset</button>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
      modal.classList.add('active');
    }, 10);

    // Prevent body scroll
    document.body.style.overflow = 'hidden';
  }

  // Global functions for fullscreen controls
  window.closeFullscreen = function() {
    const modal = document.getElementById('songFullscreen');
    if(modal) {
      modal.classList.remove('active');
      setTimeout(() => {
        modal.remove();
        document.body.style.overflow = '';
      }, 300);
    }
  };

  let currentFontSize = 1;
  window.adjustFontSize = function(delta) {
    currentFontSize += delta;
    currentFontSize = Math.max(0.8, Math.min(2, currentFontSize));
    const content = document.getElementById('fullscreenLyrics');
    if(content) {
      content.style.fontSize = `${currentFontSize}em`;
    }
  };

  window.resetFontSize = function() {
    currentFontSize = 1;
    const content = document.getElementById('fullscreenLyrics');
    if(content) {
      content.style.fontSize = '1em';
    }
  };

  // ESC key to close
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape') {
      window.closeFullscreen();
    }
  });

  render();
})();
