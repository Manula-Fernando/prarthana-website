// Simple HTML partial injection for navbar & footer reuse
(function(){
  // NOTE: Place your logo image files in assets/images and ensure correct filenames below.
  const navbarHTML = `
  <header id="navbar" class="fixed top-0 inset-x-0 z-50">
    <div class="navbar-container">
      <div class="navbar-logos">
        <a href="index.html" class="logo-link" aria-label="Home">
          <img src="assets/images/prarthana-logo-dark.jpg" data-light-src="assets/images/prarthana-logo-light.jpg" alt="Prarthana Logo" class="navbar-logo swap-logo" onerror="this.style.display='none'"/>
          <img src="assets/images/demo-band-dark.jpg" data-light-src="assets/images/demo-band-light.jpg" alt="Demo & Sons Logo" class="navbar-logo swap-logo" onerror="this.style.display='none'"/>
        </a>
      </div>
      <nav class="navbar-nav">
        <button id="menuBtn" class="mobile-menu-btn" aria-label="Toggle Menu">
          <i class="ti ti-menu-2"></i>
        </button>
        <div class="nav-tabs">
          <a href="index.html" class="nav-tab">Home</a>
          <a href="lyrics.html" class="nav-tab">Lyrics</a>
        </div>
        <button id="themeToggle" class="theme-toggle-btn" title="Toggle Theme">
          <i class="ti ti-moon-stars"></i>
        </button>
      </nav>
    </div>
    <div id="mobileMenu" class="mobile-menu">
      <a href="index.html" class="mobile-nav-link">Home</a>
      <a href="lyrics.html" class="mobile-nav-link">Lyrics</a>
      <button id="mobileThemeToggle" class="mobile-theme-btn">
        <i class="ti ti-moon-stars"></i> Toggle Theme
      </button>
    </div>
  </header>`;

  const footerHTML = `
  <footer class="site-footer">
    <div class="footer-container">
      <div class="footer-logos">
        <img src="assets/images/university-logo.png" alt="University Logo" class="footer-logo" onerror="this.style.display='none'"/>
        <img src="assets/images/prarthana-logo-dark.jpg" data-light-src="assets/images/prarthana-logo-light.jpg" alt="Prarthana Logo" class="footer-logo swap-logo" onerror="this.style.display='none'"/>
        <img src="assets/images/demo-band-dark.jpg" data-light-src="assets/images/demo-band-light.jpg" alt="Demo & Sons Logo" class="footer-logo swap-logo" onerror="this.style.display='none'"/>
      </div>
      <div class="footer-nav">
        <a href="index.html" class="footer-nav-link">Home</a>
        <a href="lyrics.html" class="footer-nav-link">Lyrics</a>
      </div>
      <div class="footer-social">
        <a href="mailto:info@demoandsons.com" class="social-icon" aria-label="Email" title="Contact Us">
          <i class="ti ti-mail"></i>
        </a>
        <a href="#" class="social-icon" aria-label="Instagram" title="Follow on Instagram">
          <i class="ti ti-brand-instagram"></i>
        </a>
        <a href="#" class="social-icon" aria-label="Facebook" title="Like on Facebook">
          <i class="ti ti-brand-facebook"></i>
        </a>
      </div>
      <div class="footer-copyright">
        <p>© <span id="year"></span> Demo & Sons' • ප්‍රාර්ථනා • All rights reserved.</p>
      </div>
    </div>
  </footer>`;

  document.querySelectorAll('[data-include="navbar"]').forEach(el=> el.outerHTML = navbarHTML);
  document.querySelectorAll('[data-include="footer"]').forEach(el=> el.outerHTML = footerHTML);

  // Initialize theme functionality after HTML injection
  initializeTheme();

  // After inject: mark active nav link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-tab, .mobile-nav-link').forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path) a.classList.add('active');
  });

  // Initialize theme system
  function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const mobileThemeToggle = document.getElementById('mobileThemeToggle');
    const root = document.documentElement;
    
    function toggleTheme(){
      if(root.classList.contains('light')){ 
        root.classList.remove('light'); 
        root.classList.add('dark'); 
        localStorage.setItem('theme','dark'); 
      } else { 
        root.classList.remove('dark'); 
        root.classList.add('light'); 
        localStorage.setItem('theme','light'); 
      }
      swapLogos(); // Call logo swap after theme change
    }
    
    function swapLogos(){
      const lightMode = root.classList.contains('light');
      document.querySelectorAll('img.swap-logo[data-light-src]').forEach(img=>{
        const darkSrc = img.getAttribute('data-dark-src') || img.getAttribute('src');
        const lightSrc = img.getAttribute('data-light-src');
        if(!img.getAttribute('data-dark-src')) img.setAttribute('data-dark-src', darkSrc);
        const desired = lightMode ? lightSrc : img.getAttribute('data-dark-src');
        if(desired && img.getAttribute('src') !== desired){ 
          img.style.opacity='0'; 
          setTimeout(()=>{ 
            img.setAttribute('src', desired); 
            img.style.opacity='1'; 
          },150); 
        }
      });
    }
    
    const stored = localStorage.getItem('theme');
    if(stored){ 
      root.classList.remove('light','dark'); 
      root.classList.add(stored); 
    } else {
      // Default to dark theme
      root.classList.add('dark');
    }
    
    // Initial logo swap
    swapLogos();
    
    // Add event listeners for theme toggle
    if(themeToggle) themeToggle.addEventListener('click', toggleTheme);
    if(mobileThemeToggle) mobileThemeToggle.addEventListener('click', toggleTheme);
  }
})();
