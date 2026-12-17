// Ensure GSAP and ScrollTrigger are registered
gsap.registerPlugin(ScrollTrigger);

/* ==========================================
   PHASE 1: HERO / MAIN PAGE PARALLAX TIMELINE
   ========================================== */
const parallaxTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".main-page",
        start: "top top",
        end: "bottom top",
        scrub: 1,
        pin:true
    }
});

parallaxTl
  // 1. Batman moves left immediately
  .to(".img-bat img", {
      x: -200,
      ease: "none"
  }, 0)

  // 2. Wave moves down immediately 
  .to(".wave-container", {
      y: 100,
      ease: "none"
  }, 0)

  // 3. Background layer moves slightly up (Corrected class name & added '0')
  .to(".parallax-container .layer-bg", {
      y: -100, // Reduced from -500 so it doesn't fly off-screen too quickly
      ease: "none"
  }, 0)

  // 4. Midground layer moves moderately down (Corrected class name & added '0')
  .to(".parallax-container .layer-mid", {
      y: 80,
      ease: "none"
  }, 0)

  // 5. Foreground layer shifts left quickly (Corrected class name & added '0')
  .to(".parallax-container .layer-fg", {
      y: 150,
      ease: "none"
  }, 0)

  .to(".hero-banner", {
      y: 250,
      ease: "none"
  }, 0);


/* ==========================================
   PHASE 2: SCROLL IMAGE CANVAS SEQUENCE
   ========================================== */
// INITIAL SETUP & PROPERTIES
const canvas = document.getElementById("animation-canvas");
const context = canvas.getContext("2d");

// Make the canvas match the user's screen size perfectly
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const frameCount = 80; // ⚠️ Change this to your exact total number of images
const images = [];
const sequenceController = { frame: 0 }; // A dummy object for GSAP to animate

// Function to generate the correct file path for any given frame index
const getFramePath = (index) => {
return `./images/images/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.png`;
};

// THE PRELOADER LOOP
let loadedImagesCount = 0;

for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = getFramePath(i);
    
    img.onload = () => {
        loadedImagesCount++;
        // Once the very first image loads, draw it so the screen isn't blank
        if (i === 0) renderCurrentFrame();
        
        // Once ALL images are safely cached in memory, initialize the scroll trigger
        if (loadedImagesCount === frameCount) {
            startScrollAnimation();
        }
    };
    
    images.push(img);
}

// THE CANVAS RENDERER
function renderCurrentFrame() {
    const img = images[sequenceController.frame];
    if (!img) return;

    // Clear the old frame to prevent ghosting effects
    context.clearRect(0, 0, canvas.width, canvas.height);
    
    // Scale the image proportionally to fill the screen (Object-Fit: Cover logic)
    const imageRatio = img.width / img.height;
    const canvasRatio = canvas.width / canvas.height;
    let renderWidth, renderHeight, offsetX, offsetY;

    if (canvasRatio > imageRatio) {
        renderWidth = canvas.width;
        renderHeight = canvas.width / imageRatio;
        offsetX = 0;
        offsetY = (canvas.height - renderHeight) / 2;
    } else {
        renderWidth = canvas.height * imageRatio;
        renderHeight = canvas.height;
        offsetX = (canvas.width - renderWidth) / 2;
        offsetY = 0;
    }

    context.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
}

// THE GSAP SCROLL BINDING
function startScrollAnimation() {
    gsap.to(sequenceController, {
        frame: frameCount - 1, // Animate from frame index 0 to the final index
        snap: "frame",         // Force GSAP to only land on whole integer numbers (0, 1, 2...)
        ease: "none",          // No acceleration curves; movement must track the finger 1:1
        scrollTrigger: {
            trigger: ".scroll-container", // The tall 400vh track we made in CSS
            start: "top top",             // Start the animation when the track hits the top of screen
            end: "bottom bottom",         // End it when the user reaches the bottom of the track
            scrub: 2,                     // 1 second of smooth catch-up delay when scrolling stops
        },
        onUpdate: renderCurrentFrame // Run the drawing engine every single time the frame changes
    });
}

// BONUS: HANDLE SCREEN RESIZING
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    renderCurrentFrame();
});


/* ==========================================
   PHASE 3: CANVAS TEXT OVERLAYS TIMELINE (tl3)
   ========================================== */
let tl3 = gsap.timeline({
    scrollTrigger:{
        trigger:".scroll-container",
        start:"50% 50%",
        end:"bottom bottom",
        scrub:true,
    }
});

tl3
.from(".canva-banner",{
   x:"-80vw",
   ease:"none"
},0)

.from(".canva-p1",{
   x:"70vw",
     ease:"none"
},0);

tl3
.from(".canva-p2",{
   y:"30vw",
    ease:"none"
},0);


/* ==========================================
   PHASE 4: HORIZONTAL PRODUCT LIST & GALLERY
   ========================================== */
const galleryWrapper = document.querySelector(".gallery-wrapper");

let totalwidth = galleryWrapper.scrollWidth - window.innerWidth +(window.innerHeight *0.1)
gsap.to(galleryWrapper,{
    x:-totalwidth,
    ease:"none",
    scrollTrigger:{
        trigger:".product-list",
        pin:true,
        scrub:2,
        start:"top top",
        end: () => `+=${totalwidth}`, 
        invalidateOnRefresh: true
    }
})

// Item Cards Entrance & Idle Animations
const cards = document.querySelectorAll(".items-card");
cards.forEach((card) => {
    const randomRange = (min, max) => Math.random() * (max - min) + min;

    const randomX = randomRange(-100, 100); // Random left/right starting offset
    const randomY = randomRange(-300, 300); // Random top/bottom starting offset

    // PHASE 1: The Reveal Entrance
    gsap.from(card, {
        x: randomX,       // Start from a random X position
        y: randomY,       // Start from a random Y position
        opacity: 0,       // Start completely invisible
        scale: 0.8,       // Start slightly smaller
        duration: 1.2,    // Take 1.2 seconds to arrive
        ease: "power2.out", 
        scrollTrigger: {
            trigger: ".product-list", 
            start: "top 80%",       
            toggleActions: "play none none none",
            invalidateOnRefresh: true 
        },

        // PHASE 2: Start floating AFTER the entrance animation finishes
        onComplete: () => startFloating(card) 
    });
});

// Function to make a card float up and down forever
function startFloating(card) {
    gsap.to(card, {
        y: -20, // Move up by 20px, then yoyo back down automatically
        duration: gsap.utils.random(1.5, 2.5),
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
    });
}


/* ==========================================
   PHASE 5: PRODUCT LIST HEADER/TEXT TIMELINE (tl5)
   ========================================== */
let tl5 = gsap.timeline({
    scrollTrigger:{
        trigger:".product-list",
        start:"top top",
        end:"bottom bottom",
        scrub:2,
    }
});

tl5
.from(".head-text",{
   x:"-80vw",
   ease:"none"
},0)

.from(".brand-agenda",{
   x:"80vw",
   ease:"none"
},0);