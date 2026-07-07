// Coordinates scroll-driven page turn animations, section transitions, and category jumps using GSAP & Lenis
document.addEventListener("DOMContentLoaded", () => {
  // Ensure the menu items are loaded before initializing animations
  const initPageTurns = () => {
    const bookContainer = document.getElementById("brew-book-container");
    if (!bookContainer) return;

    // Check if the DOM has been populated by menu-renderer.js
    if (bookContainer.children.length === 0) {
      setTimeout(initPageTurns, 50);
      return;
    }

    setupAnimations();
  };

  const setupAnimations = () => {
    gsap.registerPlugin(ScrollTrigger);

    const isMobile = window.innerWidth <= 768;

    if (isMobile) {
      // ── Mobile Page Stacking & Visibility ──
      const pages = [
        "#page-espresso-left",
        "#page-espresso-right",
        "#page-filter-left",
        "#page-filter-right",
        "#page-coldbrew-left",
        "#page-coldbrew-right",
        "#page-food-left",
        "#page-food-right"
      ];

      pages.forEach((selector, idx) => {
        const el = document.querySelector(selector);
        if (el) {
          gsap.set(el, {
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 100 - idx,
            opacity: idx === 0 ? 1 : 0,
            visibility: idx === 0 ? "visible" : "hidden",
            x: 0
          });
        }
      });

      gsap.set(".page-shadow-overlay", { opacity: 0, display: "none" });

      const tl = gsap.timeline({
        scrollTrigger: {
          id: "brewBookTrigger",
          trigger: "#brew-book-section",
          start: "top top",
          end: "+=500%",
          pin: true,
          scrub: true,
          refreshPriority: 1,
          onUpdate: (self) => {
            updateNavigationMobile(self.progress);
          }
        }
      });

      tl.set({}, {}, 7.0); // force duration to 7.0

      tl.addLabel("espresso", 0.05);
      tl.addLabel("filter", 1.95);
      tl.addLabel("coldbrew", 3.95);
      tl.addLabel("food", 5.95);

      // Mobile slide transitions (Intro -> Items list per category)
      // Espresso Intro -> Espresso Items
      tl.to("#page-espresso-left", { opacity: 0, x: -30, ease: "power2.inOut", duration: 0.8 }, 0.2);
      tl.set("#page-espresso-left", { visibility: "hidden" }, 1.0);
      tl.set("#page-espresso-right", { visibility: "visible" }, 0.4);
      tl.fromTo("#page-espresso-right", { opacity: 0, x: 30 }, { opacity: 1, x: 0, ease: "power2.inOut", duration: 0.8 }, 0.4);

      // Espresso Items -> Filter Intro
      tl.to("#page-espresso-right", { opacity: 0, x: -30, ease: "power2.inOut", duration: 0.8 }, 1.2);
      tl.set("#page-espresso-right", { visibility: "hidden" }, 2.0);
      tl.set("#page-filter-left", { visibility: "visible" }, 1.4);
      tl.fromTo("#page-filter-left", { opacity: 0, x: 30 }, { opacity: 1, x: 0, ease: "power2.inOut", duration: 0.8 }, 1.4);

      // Filter Intro -> Filter Items
      tl.to("#page-filter-left", { opacity: 0, x: -30, ease: "power2.inOut", duration: 0.8 }, 2.2);
      tl.set("#page-filter-left", { visibility: "hidden" }, 3.0);
      tl.set("#page-filter-right", { visibility: "visible" }, 2.4);
      tl.fromTo("#page-filter-right", { opacity: 0, x: 30 }, { opacity: 1, x: 0, ease: "power2.inOut", duration: 0.8 }, 2.4);

      // Filter Items -> Cold Brew Intro
      tl.to("#page-filter-right", { opacity: 0, x: -30, ease: "power2.inOut", duration: 0.8 }, 3.2);
      tl.set("#page-filter-right", { visibility: "hidden" }, 4.0);
      tl.set("#page-coldbrew-left", { visibility: "visible" }, 3.4);
      tl.fromTo("#page-coldbrew-left", { opacity: 0, x: 30 }, { opacity: 1, x: 0, ease: "power2.inOut", duration: 0.8 }, 3.4);

      // Cold Brew Intro -> Cold Brew Items
      tl.to("#page-coldbrew-left", { opacity: 0, x: -30, ease: "power2.inOut", duration: 0.8 }, 4.2);
      tl.set("#page-coldbrew-left", { visibility: "hidden" }, 5.0);
      tl.set("#page-coldbrew-right", { visibility: "visible" }, 4.4);
      tl.fromTo("#page-coldbrew-right", { opacity: 0, x: 30 }, { opacity: 1, x: 0, ease: "power2.inOut", duration: 0.8 }, 4.4);

      // Cold Brew Items -> Food Intro
      tl.to("#page-coldbrew-right", { opacity: 0, x: -30, ease: "power2.inOut", duration: 0.8 }, 5.2);
      tl.set("#page-coldbrew-right", { visibility: "hidden" }, 6.0);
      tl.set("#page-food-left", { visibility: "visible" }, 5.4);
      tl.fromTo("#page-food-left", { opacity: 0, x: 30 }, { opacity: 1, x: 0, ease: "power2.inOut", duration: 0.8 }, 5.4);

      // Food Intro -> Food Items
      tl.to("#page-food-left", { opacity: 0, x: -30, ease: "power2.inOut", duration: 0.8 }, 6.2);
      tl.set("#page-food-left", { visibility: "hidden" }, 7.0);
      tl.set("#page-food-right", { visibility: "visible" }, 6.4);
      tl.fromTo("#page-food-right", { opacity: 0, x: 30 }, { opacity: 1, x: 0, ease: "power2.inOut", duration: 0.8 }, 6.4);

    } else {
      // ── Desktop 3D Book Flip Initial States ──────────────────────────────────
      gsap.set("#flip-page-1", { transformOrigin: "left center", zIndex: 10, rotateY: 0 });
      gsap.set("#flip-page-2", { transformOrigin: "left center", zIndex: 9, rotateY: 0 });
      gsap.set("#flip-page-3", { transformOrigin: "left center", zIndex: 8, rotateY: 0 });

      gsap.set("#page-espresso-right", { visibility: "visible" });
      gsap.set("#page-filter-left", { visibility: "hidden" });
      gsap.set("#page-filter-right", { visibility: "visible" });
      gsap.set("#page-coldbrew-left", { visibility: "hidden" });
      gsap.set("#page-coldbrew-right", { visibility: "visible" });
      gsap.set("#page-food-left", { visibility: "hidden" });

      gsap.set(".page-shadow-overlay", { opacity: 0 });

      // ── 3D Book Entry Tilt-in ───────────────────────────────────────────────
      gsap.fromTo(["#brew-book-container", ".book-cover-underlay"], 
        { rotateX: 12, rotateY: -8, scale: 0.92, y: 100, opacity: 0 },
        {
          rotateX: 0, rotateY: 0, scale: 1, y: 0, opacity: 1,
          scrollTrigger: {
            trigger: "#brew-book-section",
            start: "top 95%",
            end: "top 15%",
            scrub: 1.5
          }
        }
      );

      // ── Brew Book Master Scroll Timeline (Scrubbed Page Turns) ───────────────
      const tl = gsap.timeline({
        scrollTrigger: {
          id: "brewBookTrigger",
          trigger: "#brew-book-section",
          start: "top top",
          end: "+=330%",
          pin: true,
          scrub: true,
          refreshPriority: 1,
          onUpdate: (self) => {
            updateNavigation(self.progress);
          }
        }
      });

      tl.set({}, {}, 3.3);

      tl.addLabel("espresso", 0.05);
      tl.addLabel("filter", 0.8);
      tl.addLabel("coldbrew", 1.8);
      tl.addLabel("food", 2.9);

      // Flip Page 1: Espresso -> Filter
      tl.to("#flip-page-1", { rotateY: -180, ease: "power2.inOut", duration: 0.4 }, 0.1);
      tl.set("#page-espresso-right", { visibility: "visible" }, 0.1);
      tl.set("#page-filter-left", { visibility: "hidden" }, 0.1);
      tl.set("#page-espresso-right", { visibility: "hidden" }, 0.3);
      tl.set("#page-filter-left", { visibility: "visible" }, 0.3);

      tl.to("#page-espresso-right .page-shadow-overlay", { opacity: 0.8, duration: 0.2, ease: "power1.in" }, 0.1);
      tl.to("#page-espresso-right .page-shadow-overlay", { opacity: 0, duration: 0.2, ease: "power1.out" }, 0.3);
      tl.fromTo("#page-filter-left .page-shadow-overlay", { opacity: 0.8 }, { opacity: 0, duration: 0.2, ease: "power1.out" }, 0.3);

      // Flip Page 2: Filter -> Cold Brew
      tl.to("#flip-page-2", { rotateY: -180, ease: "power2.inOut", duration: 0.4 }, 1.1);
      tl.set("#flip-page-2", { zIndex: 11 }, 1.1);
      tl.set("#page-filter-right", { visibility: "visible" }, 1.1);
      tl.set("#page-coldbrew-left", { visibility: "hidden" }, 1.1);
      tl.set("#page-filter-right", { visibility: "hidden" }, 1.3);
      tl.set("#page-coldbrew-left", { visibility: "visible" }, 1.3);

      tl.to("#page-filter-right .page-shadow-overlay", { opacity: 0.8, duration: 0.2, ease: "power1.in" }, 1.1);
      tl.to("#page-filter-right .page-shadow-overlay", { opacity: 0, duration: 0.2, ease: "power1.out" }, 1.3);
      tl.fromTo("#page-coldbrew-left .page-shadow-overlay", { opacity: 0.8 }, { opacity: 0, duration: 0.2, ease: "power1.out" }, 1.3);

      // Flip Page 3: Cold Brew -> Food
      tl.to("#flip-page-3", { rotateY: -180, ease: "power2.inOut", duration: 0.4 }, 2.1);
      tl.set("#flip-page-3", { zIndex: 12 }, 2.1);
      tl.set("#page-coldbrew-right", { visibility: "visible" }, 2.1);
      tl.set("#page-food-left", { visibility: "hidden" }, 2.1);
      tl.set("#page-coldbrew-right", { visibility: "hidden" }, 2.3);
      tl.set("#page-food-left", { visibility: "visible" }, 2.3);

      tl.to("#page-coldbrew-right .page-shadow-overlay", { opacity: 0.8, duration: 0.2, ease: "power1.in" }, 2.1);
      tl.to("#page-coldbrew-right .page-shadow-overlay", { opacity: 0, duration: 0.2, ease: "power1.out" }, 2.3);
      tl.fromTo("#page-food-left .page-shadow-overlay", { opacity: 0.8 }, { opacity: 0, duration: 0.2, ease: "power1.out" }, 2.3);

      // Fade-in the Food items right page as the flip settles
      gsap.set("#page-food-right", { opacity: 0 });
      tl.to("#page-food-right", { opacity: 1, duration: 0.3, ease: "power1.out" }, 2.35);
    }

    // ── Steam Rise Transition (Book -> Ambience) ─────────────────────────
    const steamPaths = document.querySelectorAll(".steam-transition-path");
    if (steamPaths.length) {
      // Initialize strokeDasharray on the path elements so offset animations work!
      gsap.set(steamPaths, { strokeDasharray: 100 });
      
      // Animate steam path rising and dispersing
      gsap.timeline({
        scrollTrigger: {
          trigger: "#ambience",
          start: "top 95%",
          end: "top 10%",
          scrub: 1.2
        }
      })
      .fromTo(steamPaths, 
        { strokeDashoffset: 100, opacity: 0 },
        { strokeDashoffset: 40, opacity: 0.7, duration: 1, ease: "power1.inOut" }
      )
      .to(steamPaths, {
        strokeDashoffset: 0,
        opacity: 0,
        duration: 1,
        ease: "power1.inOut"
      });
    }

    // ── Parallax Background Vertical Letters ──────────────────────────────
    const ambienceBgText = document.querySelector(".ambience-background-text");
    if (ambienceBgText) {
      gsap.to(ambienceBgText, {
        y: -120,
        scrollTrigger: {
          trigger: "#ambience",
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }

    const philosophyBgText = document.querySelector(".philosophy-background-text");
    if (philosophyBgText) {
      gsap.to(philosophyBgText, {
        y: -150,
        scrollTrigger: {
          trigger: "#philosophy",
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }

    // ── Philosophy Transition (Ambience -> Philosophy) ───────────────────
    const philosophySec = document.getElementById("philosophy");
    if (philosophySec) {
      gsap.fromTo("#philosophy", 
        { backgroundColor: "var(--bg-terracotta)" },
        {
          backgroundColor: "var(--bg-charcoal)",
          scrollTrigger: {
            trigger: "#philosophy",
            start: "top 95%",
            end: "top 30%",
            scrub: 1
          }
        }
      );
    }

    // ── Ambience Scroll-driven Animations ─────────────────────────────────
    // Word-by-word scroll highlighting
    const highlightWords = document.querySelectorAll(".highlight-word");
    if (highlightWords.length) {
      gsap.to(highlightWords, {
        opacity: 1,
        stagger: 0.15,
        scrollTrigger: {
          trigger: ".scroll-highlight-text",
          start: "top 80%",
          end: "bottom 45%",
          scrub: true
        }
      });
    }

    // Indented quote slide-in
    gsap.from(".ambience-quote", {
      opacity: 0,
      x: -45,
      duration: 1.2,
      scrollTrigger: {
        trigger: ".ambience-quote",
        start: "top 90%",
        end: "top 65%",
        scrub: 1
      }
    });

    // Staggered value cards slide-up
    gsap.from(".ambience-card", {
      opacity: 0,
      y: 60,
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".ambience-cards-col",
        start: "top 90%",
        end: "bottom 75%",
        scrub: 1
      }
    });

    // ── Philosophy Scroll-driven Animations ──────────────────────────────
    // Alternate fade-in and slide of the three pillars
    const pillars = document.querySelectorAll(".philosophy-pillar");
    pillars.forEach((pillar, idx) => {
      const visual = pillar.querySelector(".pillar-visual");
      const text = pillar.querySelector(".pillar-text");
      const isEven = idx % 2 === 0;

      gsap.from(visual, {
        opacity: 0,
        x: isEven ? -60 : 60,
        duration: 1.2,
        scrollTrigger: {
          trigger: pillar,
          start: "top 90%",
          end: "top 60%",
          scrub: 1
        }
      });

      gsap.from(text, {
        opacity: 0,
        x: isEven ? 60 : -60,
        duration: 1.2,
        scrollTrigger: {
          trigger: pillar,
          start: "top 90%",
          end: "top 60%",
          scrub: 1
        }
      });
    });

    // Kintsugi gold path stroke drawing
    const kintsugiPath = document.getElementById("kintsugi-path");
    if (kintsugiPath) {
      let pathLength = 150;
      try {
        pathLength = kintsugiPath.getTotalLength() || 150;
      } catch(e) {}
      
      gsap.set(kintsugiPath, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
      
      gsap.to(kintsugiPath, {
        strokeDashoffset: 0,
        scrollTrigger: {
          trigger: "#pillar-wabisabi",
          start: "top 80%",
          end: "top 40%",
          scrub: 1
        }
      });
    }

    // ── Table Wipe Transition (Philosophy -> Contact) ────────────────────
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      // Bottom-up curtain wipe: start as a zero-height strip sitting at the
      // bottom edge so the reveal sweeps upward across the full width.
      gsap.set("#contact", {
        clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)"
      });

      gsap.timeline({
        scrollTrigger: {
          trigger: "#contact",
          start: "top bottom",
          end: "top top",
          scrub: 1
        }
      })
      .to("#contact", {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "power2.inOut"
      });

      // Scrub the table props slide/rotate
      gsap.fromTo(".prop-cup",
        { y: 60, rotation: -15, opacity: 0 },
        {
          y: 0,
          rotation: 0,
          opacity: 0.75,
          scrollTrigger: {
            trigger: "#contact",
            start: "top 80%",
            end: "top 10%",
            scrub: 1.5
          }
        }
      );

      gsap.fromTo(".prop-leaf",
        { y: -60, rotation: 15, opacity: 0 },
        {
          y: 0,
          rotation: 0,
          opacity: 0.65,
          scrollTrigger: {
            trigger: "#contact",
            start: "top 80%",
            end: "top 10%",
            scrub: 1.5
          }
        }
      );

      // Staggered slide/fade of the contact items
      gsap.from(".contact-content > *", {
        opacity: 0,
        y: 30,
        stagger: 0.12,
        scrollTrigger: {
          trigger: "#contact",
          start: "top 60%",
          end: "top 15%",
          scrub: 1
        }
      });
    }

    // ── Setup Category Direct Jump Click Handlers ───────────────────────
    const navButtons = document.querySelectorAll(".book-nav-btn");
    navButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const label = btn.getAttribute("data-label");
        const scrollTriggerInstance = ScrollTrigger.getById("brewBookTrigger");
        
        if (scrollTriggerInstance && typeof lenis !== "undefined") {
          // Use GSAP's labelToScroll method to get the mathematically exact target scroll position
          const targetScroll = scrollTriggerInstance.labelToScroll(label);
          lenis.scrollTo(targetScroll, { 
            duration: 1.6,
            easing: t => 1 - Math.pow(1 - t, 4) 
          });
        }
      });
    });
  };

  // Helper: updates the active navigation tab at bottom based on progress (0 to 1)
  function updateNavigation(progress) {
    const navButtons = document.querySelectorAll(".book-nav-btn");
    if (!navButtons.length) return;

    // Convert progress to spread index (0 to 3) based on new midpoints
    let activeIndex = 0;
    if (progress < 0.09) {
      activeIndex = 0; // Espresso
    } else if (progress >= 0.09 && progress < 0.39) {
      activeIndex = 1; // Filter
    } else if (progress >= 0.39 && progress < 0.70) {
      activeIndex = 2; // Cold Brew
    } else {
      activeIndex = 3; // Food
    }

    navButtons.forEach((btn, idx) => {
      btn.classList.toggle("active", idx === activeIndex);
    });
  }

  // Mobile specific navigation highlighting helper
  function updateNavigationMobile(progress) {
    const navButtons = document.querySelectorAll(".book-nav-btn");
    if (!navButtons.length) return;

    let activeIndex = 0;
    if (progress < 0.25) {
      activeIndex = 0; // Espresso
    } else if (progress >= 0.25 && progress < 0.50) {
      activeIndex = 1; // Filter
    } else if (progress >= 0.50 && progress < 0.75) {
      activeIndex = 2; // Cold Brew
    } else {
      activeIndex = 3; // Food
    }

    navButtons.forEach((btn, idx) => {
      btn.classList.toggle("active", idx === activeIndex);
    });
  }

  initPageTurns();

  // Force ScrollTrigger to sort and refresh after all DOM content and resources (like images) have fully loaded.
  // This ensures the pin-spacing of the preceding coffee-spill (#menu) is factored into the start/end offsets.
  window.addEventListener("load", () => {
    setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 100);
  });
});
