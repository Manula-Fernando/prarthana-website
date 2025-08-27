// Firefly Animation System - Creating magical childhood memories
class FireflySystem {
  constructor() {
    this.container = null;
    this.fireflies = [];
    this.isRunning = false;
    this.fireflyCount = 40; // More fireflies for full page coverage
    this.mouseX = 0;
    this.mouseY = 0;
    
    this.init();
  }

  init() {
    // Create fireflies container
    this.container = document.createElement('div');
    this.container.className = 'fireflies';
    document.body.appendChild(this.container);
    
    // Create fireflies
    this.createFireflies();
    
    // Start animation
    this.start();
    
    // Handle mouse movement for interactive effect
    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
      this.addMouseInteraction();
    });
    
    // Handle window resize
    window.addEventListener('resize', () => {
      this.repositionFireflies();
    });
  }

  addMouseInteraction() {
    // Gentle interaction - fireflies slightly avoid the cursor like shy creatures
    this.fireflies.forEach(({ element }) => {
      const rect = element.getBoundingClientRect();
      const fireflyX = rect.left + rect.width / 2;
      const fireflyY = rect.top + rect.height / 2;
      
      const distance = Math.sqrt(
        Math.pow(this.mouseX - fireflyX, 2) + Math.pow(this.mouseY - fireflyY, 2)
      );
      
      // If cursor is close (within 100px), add gentle drift away
      if (distance < 100) {
        const angle = Math.atan2(fireflyY - this.mouseY, fireflyX - this.mouseX);
        const drift = Math.max(0, 50 - distance) / 5; // Gentle drift
        
        const currentX = parseFloat(element.style.left || 0);
        const currentY = parseFloat(element.style.top || 0);
        
        const newX = currentX + Math.cos(angle) * drift * 0.1;
        const newY = currentY + Math.sin(angle) * drift * 0.1;
        
        element.style.transform = `translate(${Math.cos(angle) * drift * 0.2}px, ${Math.sin(angle) * drift * 0.2}px)`;
        
        // Reset after a moment
        setTimeout(() => {
          element.style.transform = '';
        }, 1000);
      }
    });
  }

  createFireflies() {
    for (let i = 0; i < this.fireflyCount; i++) {
      const firefly = document.createElement('div');
      firefly.className = 'firefly';
      
      // Add random variants for diversity
      const variants = ['', 'slow', 'slower', 'medium'];
      const sizes = ['', 'tiny', 'large'];
      
      const variant = variants[Math.floor(Math.random() * variants.length)];
      const size = sizes[Math.floor(Math.random() * sizes.length)];
      
      if (variant) firefly.classList.add(variant);
      if (size) firefly.classList.add(size);
      
      // Random starting position
      this.positionFirefly(firefly);
      
      // Random animation delay for natural distribution
      const delay = Math.random() * 8;
      firefly.style.animationDelay = `-${delay}s`;
      
      this.container.appendChild(firefly);
      this.fireflies.push({
        element: firefly,
        startTime: Date.now() + (delay * 1000)
      });
    }
  }

  positionFirefly(firefly) {
    // Random position across the entire screen (not just bottom)
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight; // Full screen height
    
    firefly.style.left = x + 'px';
    firefly.style.top = y + 'px';
  }

  repositionFireflies() {
    this.fireflies.forEach(({ element }) => {
      this.positionFirefly(element);
    });
  }

  start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.animate();
  }

  stop() {
    this.isRunning = false;
  }

  animate() {
    if (!this.isRunning) return;
    
    // Occasionally create new fireflies for continuous magic
    if (Math.random() < 0.008) { // Higher chance for more coverage
      this.createNewFirefly();
    }
    
    // Clean up fireflies that have completed their journey
    this.cleanupFireflies();
    
    requestAnimationFrame(() => this.animate());
  }

  createNewFirefly() {
    if (this.fireflies.length >= this.fireflyCount * 1.5) return; // Don't overwhelm
    
    const firefly = document.createElement('div');
    firefly.className = 'firefly';
    
    // Add random variants
    const variants = ['', 'slow', 'slower', 'medium'];
    const sizes = ['', 'tiny', 'large'];
    
    const variant = variants[Math.floor(Math.random() * variants.length)];
    const size = sizes[Math.floor(Math.random() * sizes.length)];
    
    if (variant) firefly.classList.add(variant);
    if (size) firefly.classList.add(size);
    
    this.positionFirefly(firefly);
    
    this.container.appendChild(firefly);
    this.fireflies.push({
      element: firefly,
      startTime: Date.now()
    });
  }

  cleanupFireflies() {
    const now = Date.now();
    this.fireflies = this.fireflies.filter(({ element, startTime }) => {
      // Remove fireflies after their animation completes
      if (now - startTime > 15000) { // 15 seconds max lifetime
        if (element.parentNode) {
          element.parentNode.removeChild(element);
        }
        return false;
      }
      return true;
    });
  }

  destroy() {
    this.stop();
    if (this.container && this.container.parentNode) {
      this.container.parentNode.removeChild(this.container);
    }
    this.fireflies = [];
  }
}

// Initialize firefly system when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Wait a moment for other scripts to load
  setTimeout(() => {
    window.fireflySystem = new FireflySystem();
  }, 500);
});

// Expose for manual control if needed
window.FireflySystem = FireflySystem;
