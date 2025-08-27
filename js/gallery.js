// Simple carousel that auto-loads images from assets/images/gallery (requires manual list since no FS access on static host)
(function(){
  const track = document.getElementById('galleryTrack');
  if(!track) return;
  // Manual list: add filenames you place in assets/images/gallery/
  const images = [
    'gallery1.jpg','gallery2.jpg','gallery3.jpg'
  ];
  track.innerHTML = images.map(src=>`<div class="min-w-full px-2"><div class="h-72 md:h-96 rounded-xl overflow-hidden relative group">
    <img src="assets/images/gallery/${src}" alt="Gallery" class="w-full h-full object-cover brightness-90 group-hover:brightness-100 transition" onerror="this.parentElement.innerHTML='<div class=\'flex items-center justify-center h-full text-gray-500 text-sm\'>Add ${src}</div>'"/>
  </div></div>`).join('');
  let index = 0;
  function go(i){ index = (i+images.length)%images.length; track.style.transform = `translateX(-${index*100}%)`; }
  document.getElementById('prevBtn')?.addEventListener('click',()=>go(index-1));
  document.getElementById('nextBtn')?.addEventListener('click',()=>go(index+1));
  setInterval(()=>go(index+1), 6000);
})();
