gsap.registerPlugin(SplitText);

window.addEventListener("DOMContentLoaded", () => {
  // 1. Text Splitting
  const navlinks = SplitText.create(".nav-items a", {
    type: "words",
    mask: "words",
    wordsClass: "nav-word"
  });

  const heading = SplitText.create(".hero-header h1", {
    type: "lines words chars",
    charsClass: "chars",
    wordsClass: "nav-word"
  });

  const footerText = SplitText.create(".hero-footer p", {
    type: "lines",
    mask: "lines",
    linesClass: "footer-line"
  });

  // Initial States for text elements, nav logo, and central logo
  gsap.set(".nav-logo img", { scale: 0 });
  gsap.set(".preloader-logo", { scale: 0.5, opacity: 0 });
  gsap.set(navlinks.words, { yPercent: 100 });
  gsap.set(heading.chars, { y: 50, opacity: 0, scale: 0.5 });
  gsap.set(footerText.lines, { yPercent: 100 });

  // 2. Positions Configuration
  const itemPositions = [
    { x: "-20vw", y: "-30vh", rotation: -20 },
    { x: "25vw", y: "-20vh", rotation: 15 },
    { x: "-32vw", y: "30vh", rotation: 12 },
    { x: "15vw", y: "25vh", rotation: -15 }
  ];

  const EXIT_DISTANCE = 3.5;
  const itemExits = itemPositions.map((target) => ({
    x: parseFloat(target.x) * EXIT_DISTANCE + "vw",
    y: parseFloat(target.y) * EXIT_DISTANCE + "vh",
    rotation: target.rotation * 2.5
  }));

  const items = gsap.utils.toArray(".item");
  const floatingTweens = [];

  // Floating Functionality
  const startFloating = (target, index) => {
    const prop = itemPositions[index];
    
    const tween = gsap.to(target, {
      x: `+=${parseFloat(prop.x) * 0.05}vw`,
      y: `+=${parseFloat(prop.y) * 0.08}vh`,
      rotation: `+=${prop.rotation * 0.15}`,
      duration: 2 + Math.random() * 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
    
    floatingTweens.push(tween);
  };

  // 3. Main GSAP Timeline Execution
  const tl = gsap.timeline();

  // Initial setup: Scale items down and hide them at the center
  tl.set(items, { scale: 0, x: 0, y: 0, rotation: 0 });

  // Step 1: Preloader reveals the screen sequentially
  tl.to(".preloader-revealer", {
    clipPath: "circle(0% at 50% 50%)", // Changed from 100% to 0% to shrink layers away
    duration: 1.2,
    stagger: {
      each: 0.15,
      from: "end" // This ensures the top colored layer peels off first!
    },
    ease: "power2.inOut"
  });

  // Turn off preloaders completely once hidden so you can click things on screen
  tl.set(".preloader, .preloader-revealer", { display: "none" });

  // Step 2: Fly the 4 snacks into their main positions
  tl.to(items, {
    scale: 1,
    x: (i) => itemPositions[i].x,
    y: (i) => itemPositions[i].y,
    rotation: (i) => itemPositions[i].rotation,
    duration: 1.2,
    ease: "power4.out",
    stagger: 0.1,
    onComplete: () => {
      // Start the idle floating animation loop once they land
      items.forEach((item, index) => startFloating(item, index));
    }
  }, "-=0.6"); // Slight overlap for a clean transition

  // Step 3: Fade and scale up central preloader logo alongside snacks landing
  tl.to(".preloader-logo", {
    scale: 1,
    opacity: 1,
    duration: 1,
    ease: "power3.out"
  }, "<");

  // Step 4: Reveal the navigation bar links and nav logo
  tl.to(navlinks.words, {
    yPercent: 0,
    duration: 1,
    ease: "power4.out",
    stagger: 0.05
  }, "-=0.4");

  tl.to(".nav-logo img", {
    scale: 1,
    duration: 0.8,
    ease: "back.out(1.7)"
  }, "-=0.8");

  // Step 5: Yeet the snacks and the central preloader logo off-screen
  tl.to(".preloader-logo", {
    y: "-120vh",
    scale: 2.5,
    duration: 1.2,
    ease: "power2.in"
  }, "+=1.0"); // Pauses for 1 second so users can view everything before exit

  tl.to(items, {
    x: (i) => itemExits[i].x,
    y: (i) => itemExits[i].y,
    rotation: (i) => itemExits[i].rotation,
    duration: 1.5,
    ease: "power4.inOut",
    stagger: 0.08,
    onStart: () => {
      // Kill the infinite floating loops so they don't fight the exit animation
      floatingTweens.forEach((t) => t.kill());
    }
  }, "<"); // Exits together with the logo

  // Step 6: Final landing page hero content reveal underneath
  tl.to(heading.chars, {
    y: 0,
    opacity: 1,
    scale: 1,
    duration: 0.8,
    stagger: 0.03,
    ease: "power3.out"
  }, "-=0.8");

  tl.to(footerText.lines, {
    yPercent: 0,
    duration: 1,
    stagger: 0.1,
    ease: "power4.out"
  }, "-=0.6");
});gsap.registerPlugin(SplitText);

window.addEventListener("DOMContentLoaded", () => {
  // 1. Text Splitting
  const navlinks = SplitText.create(".nav-items a", {
    type: "words",
    mask: "words",
    wordsClass: "nav-word"
  });

  const heading = SplitText.create(".hero-header h1", {
    type: "lines words chars",
    charsClass: "chars",
    wordsClass: "nav-word"
  });

  const footerText = SplitText.create(".hero-footer p", {
    type: "lines",
    mask: "lines",
    linesClass: "footer-line"
  });

  // Initial States for text elements, nav logo, and central logo
  gsap.set(".nav-logo img", { scale: 0 });
  gsap.set(".preloader-logo", { scale: 0.5, opacity: 0 });
  gsap.set(navlinks.words, { yPercent: 100 });
  gsap.set(heading.chars, { y: 50, opacity: 0, scale: 0.5 });
  gsap.set(footerText.lines, { yPercent: 100 });

  // 2. Positions Configuration
  const itemPositions = [
    { x: "-20vw", y: "-30vh", rotation: -20 },
    { x: "25vw", y: "-20vh", rotation: 15 },
    { x: "-32vw", y: "30vh", rotation: 12 },
    { x: "15vw", y: "25vh", rotation: -15 }
  ];

  const EXIT_DISTANCE = 3.5;
  const itemExits = itemPositions.map((target) => ({
    x: parseFloat(target.x) * EXIT_DISTANCE + "vw",
    y: parseFloat(target.y) * EXIT_DISTANCE + "vh",
    rotation: target.rotation * 2.5
  }));

  const items = gsap.utils.toArray(".item");
  const floatingTweens = [];

  // Floating Functionality
  const startFloating = (target, index) => {
    const prop = itemPositions[index];
    
    const tween = gsap.to(target, {
      x: `+=${parseFloat(prop.x) * 0.05}vw`,
      y: `+=${parseFloat(prop.y) * 0.08}vh`,
      rotation: `+=${prop.rotation * 0.15}`,
      duration: 2 + Math.random() * 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
    
    floatingTweens.push(tween);
  };

  // 3. Main GSAP Timeline Execution
  const tl = gsap.timeline();

  // Initial setup: Scale items down and hide them at the center
  tl.set(items, { scale: 0, x: 0, y: 0, rotation: 0 });

  // Step 1: Preloader reveals the screen sequentially
 tl.to(".preloader-revealer", {
    clipPath: "circle(100% at 50% 50%)",
    duration: 1.2,
    stagger: 0.25,
    ease: "power2.inOut"
  });

  // Turn off preloaders completely once hidden so you can click things on screen
  tl.set(".preloader, .preloader-revealer", { display: "none" });

  // Step 2: Fly the 4 snacks into their main positions
  tl.to(items, {
    scale: 1,
    x: (i) => itemPositions[i].x,
    y: (i) => itemPositions[i].y,
    rotation: (i) => itemPositions[i].rotation,
    duration: 1.2,
    ease: "power4.out",
    stagger: 0.1,
    onComplete: () => {
      // Start the idle floating animation loop once they land
      items.forEach((item, index) => startFloating(item, index));
    }
  }, "-=0.6"); // Slight overlap for a clean transition

  // Step 3: Fade and scale up central preloader logo alongside snacks landing
  tl.to(".preloader-logo", {
    scale: 1,
    opacity: 1,
    duration: 1,
    ease: "power3.out"
  }, "<");

  // Step 4: Reveal the navigation bar links and nav logo
  tl.to(navlinks.words, {
    yPercent: 0,
    duration: 1,
    ease: "power4.out",
    stagger: 0.05
  }, "-=0.4");

  tl.to(".nav-logo img", {
    scale: 1,
    duration: 0.8,
    ease: "back.out(1.7)"
  }, "-=0.8");

  // Step 5: Yeet the snacks and the central preloader logo off-screen
  tl.to(".preloader-logo", {
    y: "-120vh",
    scale: 2.5,
    duration: 1.2,
    ease: "power2.in"
  }, "+=1.0"); // Pauses for 1 second so users can view everything before exit

  tl.to(items, {
    x: (i) => itemExits[i].x,
    y: (i) => itemExits[i].y,
    rotation: (i) => itemExits[i].rotation,
    duration: 1.5,
    ease: "power4.inOut",
    stagger: 0.08,
    onStart: () => {
      // Kill the infinite floating loops so they don't fight the exit animation
      floatingTweens.forEach((t) => t.kill());
    }
  }, "<"); // Exits together with the logo

  // Step 6: Final landing page hero content reveal underneath
  tl.to(heading.chars, {
    y: 0,
    opacity: 1,
    scale: 1,
    duration: 0.8,
    stagger: 0.03,
    ease: "power3.out"
  }, "-=0.8");

  tl.to(footerText.lines, {
    yPercent: 0,
    duration: 1,
    stagger: 0.1,
    ease: "power4.out"
  }, "-=0.6");
});