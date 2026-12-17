gsap.registerPlugin(ScrollTrigger);

// Timeline 1: Main Hero Shrink & Banners
let tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".main",
    start: "top top",
    end: "+=100%",
    scrub: 1.3,
    pin: true,
  }
});

tl.to(".hero", {
  scale: 0.5,
  backgroundColor: "transparent",
  ease: "power1.inOut",
  borderRadius: 26,
});

tl.from(".left-banner", { x: "-50vw" }, "-=0.2");
tl.from(".right-banner", { x: "50vw" }, "-=0.4");


// Timeline 2: Zoom Reveal Hero-1 to Hero-2
let tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".zoom-container",
    start: "top top",
    end: "+=2000",
    scrub: 1,
    pin: true,
  }
});

tl2.to(".hero-1", {
  rotate: 150,
  scale: 20,
  opacity: 0,
  pointerEvents: "none",
  duration: 3,
  ease: "power1.inOut",
}, 0);




// Timeline 1 & Timeline 2 remain unchanged...

// ----------------------------------------------------
// Timeline 3: Target Slot + Playlist Sync
// ----------------------------------------------------
const displays = gsap.utils.toArray('.card-display');
const thumbs = gsap.utils.toArray('.thumb');

// Set initial states for incoming display cards
displays.forEach((card, i) => {
  if (i > 0) {
    gsap.set(card, {
      scale: 0.2,
      x: "150%",
      y: "80%",
      opacity: 0,
      transformOrigin: "center center"
    });
  }
});

// Set first thumbnail active by default
thumbs[0].classList.add('active');

let tl3 = gsap.timeline({
  scrollTrigger: {
    trigger: '.hero-3',
    start: 'top top',
    end: `+=${displays.length * 100}%`,
    pin: true,
    scrub: 1,
  }
});

displays.forEach((card, index) => {
  if (index === 0) return;

  // Animate next card to scale up inside target slot
  tl3.to(card, {
    scale: 1,
    x: "0%",
    y: "0%",
    opacity: 1,
    duration: 1,
    ease: "power2.out",
    onStart: () => updateActiveThumb(index),
    onReverseComplete: () => updateActiveThumb(index - 1)
  });
});

function updateActiveThumb(activeIndex) {
  thumbs.forEach((thumb, i) => {
    thumb.classList.toggle('active', i === activeIndex);
  });
}