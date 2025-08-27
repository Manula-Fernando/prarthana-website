// Open mic search page logic
(function(){
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  if(!input || !results || !window.LYRICS_DATA) return;
  const fuse = new Fuse(window.LYRICS_DATA,{ keys:['title','lyrics'], threshold:0.35, includeScore:true });
  function render(list){
    results.innerHTML = list.map(res=>{
      const s = res.item;
      const snippet = s.lyrics.slice(0,120).replace(/\n/g,' ') + (s.lyrics.length>120?'…':'');
      return `<div class="song-card">
        <div class="song-header" data-toggle>
          <h4>${s.title}</h4>
          <div class="flex items-center gap-2">
            <span class="badge ${s.session==='slow'?'badge-slow':s.session==='fast'?'badge-fast':'badge-open'}">${s.session}</span>
            <button aria-label="Expand" class="toggle-btn"><i class="ti ti-chevron-down"></i></button>
          </div>
        </div>
        <div class="song-body">${s.lyrics}</div>
      </div>`;
    }).join('');
  }
  render(window.LYRICS_DATA.map(item=>({ item })));
  input.addEventListener('input',()=>{
    const q = input.value.trim();
    if(!q) { render(window.LYRICS_DATA.map(item=>({ item }))); return; }
    render(fuse.search(q));
  });
  results.addEventListener('click', e=>{
    const header = e.target.closest('[data-toggle]');
    if(!header) return;
    const body = header.parentElement.querySelector('.song-body');
    body.classList.toggle('open');
    const icon = header.querySelector('i');
    if(icon){ icon.classList.toggle('ti-chevron-down'); icon.classList.toggle('ti-chevron-up'); }
  });
})();
