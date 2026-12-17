// Register the ScrollTrigger plugin with GSAP
gsap.registerPlugin(ScrollTrigger);

// Select all text slides and active background images
const slides = gsap.utils.toArray(".slide");
const bgImages = gsap.utils.toArray(".active-slide img");

// Set all background images to invisible initially
gsap.set(bgImages, { opacity: 0 });

// Master timeline bound to the 2000vh height container scroll
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".container",
    start: "top top",
    end: "bottom bottom",
    scrub: 1, 
  }
});

// Loop through each element block
slides.forEach((slide, index) => {
  
  // 1. Z-axis translation for the 3D tunnel text slide
  let startZ = -((10 - (index + 1)) * 2500); 
  if (index === 0 || index === 1) startZ = index === 0 ? -22500 : -22000;

  tl.to(slide, {
    z: startZ + 24000, 
    ease: "none"
  }, 0);

  // 2. Opacity handler for the moving 3D slides
  tl.to(slide, {
    keyframes: {
      "0%": { opacity: index < 8 ? 0 : 1 },
      "20%": { opacity: 1 },
      "85%": { opacity: 1 },
      "100%": { opacity: 0 }
    },
    ease: "none"
  }, 0);

  // 3. Smooth active background crossfade using percentage bounds
  if (bgImages[index]) {
    // Calculate precise enter, peak, and exit steps per background slide
    const startPerc = Math.max(0, (index - 1) * 10);
    const peakPerc = index * 10;
    const endPerc = Math.min(100, (index + 1) * 10);

    const kf = {};
    kf[`${startPerc}%`] = { opacity: 0 };
    kf[`${peakPerc}%`] = { opacity: 0.35 }; // Targets your CSS opacity setting
    kf[`${endPerc}%`] = { opacity: 0 };

    tl.to(bgImages[index], {
      keyframes: kf,
      ease: "none"
    }, 0);
  }
});