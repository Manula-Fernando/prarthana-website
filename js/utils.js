// Utility + shared behaviors
(function(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if(menuBtn && mobileMenu){
    menuBtn.addEventListener('click',()=>{
      const isHidden = mobileMenu.classList.toggle('show');
      // lock body scroll when menu shown
      if(mobileMenu.classList.contains('show')){ 
        document.body.style.overflow='hidden'; 
      } else { 
        document.body.style.overflow=''; 
      }
    });
  }

  // Active nav link highlighting
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-tab, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // Responsive: limit open lyrics panel height on very small screens
  function adjustLyricsHeights(){
    const small = window.innerHeight < 640;
    document.querySelectorAll('.song-body.open').forEach(b=>{
      b.style.maxHeight = small ? '45vh' : 'none';
      b.style.overflowY = small ? 'auto' : 'visible';
    });
  }
  window.addEventListener('resize', adjustLyricsHeights);
  document.addEventListener('click', e=>{ if(e.target.closest('.song-header')) setTimeout(adjustLyricsHeights,0); });
})();
