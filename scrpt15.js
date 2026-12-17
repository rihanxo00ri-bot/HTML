// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

/* ==========================================================================
   1. HERO ANIMATION (Initial Page Load)
   ========================================================================== */
const tlHero = gsap.timeline({ defaults: { ease: "power4.out" } });

tlHero
    // Fade in the blurred header navigation smoothly
    .from("header", {
        y: -50,
        opacity: 0,
        duration: 1.2
    })
    // Scale up the product bottle elegantly while dropping it into position
    .from(".model", {
        scale: 0.8,
        y: 100,
        opacity: 0,
        duration: 1.8,
        delay: -0.8
    })
    // Fade and spread the background foam accent
    .from(".foam", {
        x: -50,
        opacity: 0,
        duration: 1.5,
        delay: -1.2
    })
    // Simultaneously bring both overlapping text layers together
    .from(".hero-text", {
        letterSpacing: "30px",
        opacity: 0,
        duration: 2,
        delay: -1.5
    })
    // Reveal the lower message call-to-action details
    .from(".hero-banner p, .cta-btn", {
        y: 30,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        delay: -0.8
    });

/* ==========================================================================
   2. SCROLLPARALLAX EFFECT (Hero Section)
   ========================================================================== */
// Creates an organic depth effect as the user starts scrolling down
gsap.to(".hero-text", {
    scrollTrigger: {
        trigger: ".main-content",
        start: "top top",
        end: "bottom top",
        scrub: true
    },
    y: -80, // Text floats slightly upward slower than the page
});

gsap.to(".model", {
    scrollTrigger: {
        trigger: ".main-content",
        start: "top top",
        end: "bottom top",
        scrub: true
    },
    y: -40, // Bottle moves slower to generate multi-plane 3D depth
    scale: 1.05
});

/* ==========================================================================
   3. EDITORIAL SECTION REVEALS (Pro-V & Product Slider)
   ========================================================================== */
// Smooth fade-up reveal for the core Pro-V Banner section
gsap.from(".bnr-slide .lft-content > *", {
    scrollTrigger: {
        trigger: ".bnr-slide",
        start: "top 75%", // Starts when the section enters 75% of viewport height
        toggleActions: "play none none reverse" 
    },
    y: 50,
    opacity: 0,
    stagger: 0.2,
    duration: 1,
    ease: "power3.out"
});

// Staggered reveal for each individual product profile inside the slider stack
const products = gsap.utils.toArray(".product-info");

products.forEach((product) => {
    gsap.from(product.querySelectorAll("h1, p"), {
        scrollTrigger: {
            trigger: product,
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power2.out"
    });
});