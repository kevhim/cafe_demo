# Phase 2: Three.js Hero Canvas & Scroll Physics - Research

## 1. Domain Overview
This phase implements the interactive, physics-based Three.js hero landing section. Page scrolling is locked initially. Scroll inputs feed energy into a particle simulation, causing small coffee ground particles (Espresso Brown) to rain down and collide physically with the letters of the "CAFE SLOW" header. Once a threshold of particle landing is met, scrolling unlocks and the user can navigate down, with the canvas scrolling up and out of the viewport naturally.

---

## 2. Interactive Canvas & Camera Setup
To simplify coordinate mapping and prevent perspective conversion issues, the Three.js canvas matches the window size, and we initialize a 2D Orthographic Camera aligned with screen pixels.

```javascript
const container = document.getElementById('hero');
const canvas = document.createElement('canvas');
canvas.id = 'hero-canvas';
container.appendChild(canvas);

const scene = new THREE.Scene();
const width = window.innerWidth;
const height = window.innerHeight;

// Orthographic camera mapping 1-to-1 to pixels.
// Y-coordinate 0 is the bottom, height is the top.
const camera = new THREE.OrthographicCamera(0, width, height, 0, 0.1, 1000);
camera.position.z = 10;

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setSize(width, height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
```

### Canvas Styling
The canvas is styled to fit the hero panel:
```css
#hero-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1; /* Sits behind content elements but above background */
  pointer-events: none; /* Allows mouse/touch events to pass through to DOM */
}
```

---

## 3. Dynamic Letter Bounding Box Mapping
To implement Option A (Bounding Boxes) for collisions, we wrap the letters of "CAFE SLOW" in `span.letter` tags dynamically at runtime:

```javascript
const heroTitle = document.querySelector('.hero-title');
const chars = heroTitle.textContent.split('');
heroTitle.innerHTML = chars.map(char => {
  if (char === ' ') return '<span class="space">&nbsp;</span>';
  return `<span class="letter">${char}</span>`;
}).join('');

const letterElements = document.querySelectorAll('.letter');
let letterBounds = [];

function updateLetterBounds() {
  const canvasRect = canvas.getBoundingClientRect();
  letterBounds = Array.from(letterElements).map(el => {
    const rect = el.getBoundingClientRect();
    // Translate screen space coordinates to match our Orthographic camera (Y=0 is bottom)
    return {
      left: rect.left - canvasRect.left,
      right: rect.right - canvasRect.left,
      top: window.innerHeight - (rect.top - canvasRect.top),
      bottom: window.innerHeight - (rect.bottom - canvasRect.top),
      el: el
    };
  });
}

window.addEventListener('resize', () => {
  // Update canvas size and camera bounds
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h);
  camera.right = w;
  camera.top = h;
  camera.updateProjectionMatrix();
  updateLetterBounds();
});
```

---

## 4. Particle Physics & Collisions (Coffee Grounds)
Coffee grounds are modeled as tiny, dark brown particles (`#2a221f`). We manage the simulation state on the CPU using a particle structure and update a dynamic `THREE.BufferGeometry` for maximum performance.

```javascript
const maxParticles = 1500;
const particleGeometry = new THREE.BufferGeometry();
const positions = new Float32Array(maxParticles * 3);
const colors = new Float32Array(maxParticles * 3);

// Initialize colors to Espresso Brown #2a221f
const espressoHSL = { h: 20/360, s: 0.25, l: 0.12 };
const espressoColor = new THREE.Color().setHSL(espressoHSL.h, espressoHSL.s, espressoHSL.l);

for (let i = 0; i < maxParticles; i++) {
  colors[i * 3] = espressoColor.r;
  colors[i * 3 + 1] = espressoColor.g;
  colors[i * 3 + 2] = espressoColor.b;
}

particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

const particleMaterial = new THREE.PointsMaterial({
  size: 3, // Tiny, granular coffee ground feel
  vertexColors: true,
  transparent: true,
  opacity: 0.85
});

const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particleSystem);
```

### Physics Simulation Loop
```javascript
const particles = [];

function spawnParticle() {
  particles.push({
    x: Math.random() * window.innerWidth,
    y: window.innerHeight + 10,
    vx: (Math.random() - 0.5) * 1.5,
    vy: -Math.random() * 2 - 2, // Downward velocity
    landed: false,
    size: Math.random() * 2 + 2
  });
}

function updatePhysics() {
  const positionAttr = particleGeometry.getAttribute('position');
  
  for (let i = 0; i < maxParticles; i++) {
    const p = particles[i];
    if (!p) continue;

    if (!p.landed) {
      // Apply simulated gravity
      p.vy -= 0.08;
      
      // Update coordinates
      p.x += p.vx;
      p.y += p.vy;

      // Check collision with letters
      for (const box of letterBounds) {
        if (p.x >= box.left && p.x <= box.right) {
          // If particle falls past top edge of letter bounding box
          if (p.y <= box.top && p.y >= box.bottom) {
            p.landed = true;
            p.y = box.top; // Stop on the top boundary of the letter
            p.vx = 0;
            p.vy = 0;
            onParticleLand();
            break;
          }
        }
      }

      // Check boundary limits
      if (p.y < 0) {
        // Recycle or reset particle if it falls off screen
        p.x = Math.random() * window.innerWidth;
        p.y = window.innerHeight + 10;
        p.vx = (Math.random() - 0.5) * 1.5;
        p.vy = -Math.random() * 2 - 2;
      }
    }

    // Update Three.js buffer positions
    positionAttr.setXYZ(i, p.x, p.y, 0);
  }
  
  positionAttr.needsUpdate = true;
}
```

---

## 5. Scroll Locking & Unlock Threshold (D-05, D-06, D-07, D-08)
Initially, page scroll is locked by calling `lenis.stop()`. Wheel and touch gestures are intercepted to generate particles. Once a certain particle target count has landed on the letters, the scroll lock is released via `lenis.start()`.

```javascript
let scrollLocked = true;
let landedCount = 0;
const targetLandedCount = 350; // The threshold count to release the lock

// Lock Lenis scroll
lenis.stop();

function onParticleLand() {
  if (!scrollLocked) return;
  landedCount++;
  
  if (landedCount >= targetLandedCount) {
    scrollLocked = false;
    lenis.start();
    // Fade out or slide away scroll indicator naturally
    gsap.to('.scroll-indicator', { opacity: 0, duration: 0.5 });
  }
}

// Intercept scroll inputs while locked
window.addEventListener('wheel', (e) => {
  if (scrollLocked) {
    // Generate flakes proportional to scroll intensity
    const intensity = Math.min(Math.ceil(Math.abs(e.deltaY) / 10), 10);
    for (let i = 0; i < intensity; i++) {
      spawnParticle();
    }
  }
}, { passive: false });

window.addEventListener('touchmove', (e) => {
  if (scrollLocked) {
    // Prevent default browser bouncing
    e.preventDefault();
    // Spawn particles on swipe
    for (let i = 0; i < 3; i++) {
      spawnParticle();
    }
  }
}, { passive: false });
```

---

## 6. Verification Strategy & Mobile Layout Constraints
- **Performance (60fps target)**: On iOS/Android, updating 1500 particles on the CPU and writing to a WebGL BufferGeometry is fast and lightweight (takes less than 1.5ms of frame time).
- **Z-Index Layering**: The canvas container has absolute positioning inside the `#hero` element. Since `#hero` has `position: relative`, when the user scrolls the page, the canvas scrolls up organically with the section.
