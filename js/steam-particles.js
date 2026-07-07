// Lightweight HTML5 Canvas-based steam particle generator for menu hover effects
document.addEventListener("DOMContentLoaded", () => {
  const bookContainer = document.getElementById("brew-book-container");
  if (!bookContainer) return;

  // Create canvas overlay
  const canvas = document.createElement("canvas");
  canvas.id = "steam-canvas";
  canvas.style.position = "absolute";
  canvas.style.top = "0";
  canvas.style.left = "0";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "200"; // Sits on top of all page faces
  canvas.style.transform = "translateZ(100px)"; // Lift canvas in 3D space to overlay page faces
  bookContainer.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let particles = [];
  let isLoopActive = false;
  let rafId = null;

  // Hover state tracking
  let hoveredItem = null;
  let spawnX = 0;
  let spawnY = 0;
  let spawnTimer = 0;

  // Handle canvas sizing
  const resizeCanvas = () => {
    canvas.width = bookContainer.offsetWidth;
    canvas.height = bookContainer.offsetHeight;
  };
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // Particle blueprint class
  class SteamParticle {
    constructor(startX, startY) {
      this.x = startX;
      this.y = startY;
      // Drift upwards slightly and randomly
      this.vy = -0.5 - Math.random() * 0.7;
      // Gentle side drift
      this.vx = (Math.random() - 0.5) * 0.3;
      
      // Size starts small and expands like dissipating steam
      this.baseSize = 6 + Math.random() * 5;
      this.maxSize = this.baseSize * (2.6 + Math.random() * 1.4);
      
      // Life parameters
      this.age = 0;
      this.maxAge = 75 + Math.random() * 45; // 1.25 to 2.0 seconds at 60fps
      
      // Wobble motion
      this.wobbleOffset = Math.random() * Math.PI * 2;
      this.wobbleSpeed = 0.04 + Math.random() * 0.04;
      this.wobbleRange = 0.25 + Math.random() * 0.35;
    }

    update() {
      this.age++;
      this.y += this.vy;
      // Organic sine wave side sway
      this.x += this.vx + Math.sin(this.age * this.wobbleSpeed + this.wobbleOffset) * this.wobbleRange;
    }

    draw(ctx) {
      const progress = this.age / this.maxAge;
      
      // Soft fade-in then fade-out curve
      let alpha = 0;
      if (progress < 0.2) {
        alpha = progress * 5 * 0.38; // Fade in up to 0.38 max
      } else {
        alpha = (1 - progress) * 1.25 * 0.38; // Fade out to 0
      }

      const size = this.baseSize + (this.maxSize - this.baseSize) * progress;

      // Draw soft cloud radial gradient
      const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, size);
      // Warm espresso brown/grey tone matching text color
      grad.addColorStop(0, `rgba(90, 72, 65, ${alpha})`);
      grad.addColorStop(0.4, `rgba(90, 72, 65, ${alpha * 0.45})`);
      grad.addColorStop(1, "rgba(90, 72, 65, 0)");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(this.x, this.y, size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Animation Loop
  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Continuous spawning if hovering
    if (hoveredItem) {
      spawnTimer++;
      // Spawn a new particle every 3 frames (~20 particles per second)
      if (spawnTimer % 3 === 0) {
        // Spawn slightly offset from center for volumetric drift
        const offsetX = (Math.random() - 0.5) * 16;
        const offsetY = (Math.random() - 0.5) * 6;
        particles.push(new SteamParticle(spawnX + offsetX, spawnY + offsetY));
      }
    }

    // Update and draw active particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.update();
      if (p.age >= p.maxAge) {
        particles.splice(i, 1);
      } else {
        p.draw(ctx);
      }
    }

    // Stop animation loop if no particles are left and no active hover
    if (particles.length === 0 && !hoveredItem) {
      isLoopActive = false;
      cancelAnimationFrame(rafId);
      rafId = null;
    } else {
      rafId = requestAnimationFrame(tick);
    }
  };

  const startLoop = () => {
    if (!isLoopActive) {
      isLoopActive = true;
      rafId = requestAnimationFrame(tick);
    }
  };

  // Listen to mouse events inside the book container (delegated hover)
  bookContainer.addEventListener("mousemove", (e) => {
    const itemName = e.target.closest(".menu-item-name");
    if (itemName) {
      hoveredItem = itemName;
      const containerRect = bookContainer.getBoundingClientRect();
      spawnX = e.clientX - containerRect.left;
      spawnY = e.clientY - containerRect.top;
      startLoop();
    } else {
      hoveredItem = null;
    }
  });

  // Handle mouse leaving the menu items or container
  bookContainer.addEventListener("mouseout", (e) => {
    const itemName = e.target.closest(".menu-item-name");
    if (itemName) {
      // Check if mouse actually left the item boundaries
      const related = e.relatedTarget;
      if (!related || !itemName.contains(related)) {
        hoveredItem = null;
      }
    }
  });

  bookContainer.addEventListener("mouseleave", () => {
    hoveredItem = null;
  });

  // Touch triggers for mobile compatibility
  bookContainer.addEventListener("touchstart", (e) => {
    const itemName = e.target.closest(".menu-item-name");
    if (!itemName) return;

    const itemRect = itemName.getBoundingClientRect();
    const containerRect = bookContainer.getBoundingClientRect();

    const startX = itemRect.left - containerRect.left + itemRect.width / 2;
    const startY = itemRect.top - containerRect.top + itemRect.height / 2;

    // Spawn a burst of steam on tap
    for (let i = 0; i < 5; i++) {
      particles.push(new SteamParticle(
        startX + (Math.random() - 0.5) * 20,
        startY + (Math.random() - 0.5) * 10
      ));
    }
    startLoop();
  });
});
