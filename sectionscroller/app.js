import * as THREE from 'three';
import gsap from 'gsap'; // Great for smooth animations

// 1. Setup Scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('webgl-canvas-container').appendChild(renderer.domElement);

// Add some placeholder particles/stars for the "world"
const geometry = new THREE.BufferGeometry();
const vertices = [];
for ( let i = 0; i < 10000; i ++ ) {
    vertices.push(THREE.MathUtils.randFloatSpread(2000)); // x
    vertices.push(THREE.MathUtils.randFloatSpread(2000)); // y
    vertices.push(THREE.MathUtils.randFloatSpread(2000)); // z
}
geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
const particles = new THREE.Points(geometry, new THREE.PointsMaterial({ color: 0x888888 }));
scene.add(particles);

camera.position.z = 500;

// 2. The Portal Function
window.openPortal = function(worldName) {
    const desktopUI = document.getElementById('desktop-ui');
    
    // Fade out the desktop UI
    gsap.to(desktopUI, { opacity: 0, duration: 1, pointerEvents: 'none' });

    // Animate the camera zooming incredibly fast into the scene (Portal Effect)
    gsap.to(camera.position, {
        z: 0, // Zoom deep into the scene
        duration: 2.5,
        ease: "power4.inOut",
        onComplete: () => {
            // Once zoomed in, load the specific world content
            loadWorld(worldName);
        }
    });
};

function loadWorld(worldName) {
    console.log("Welcome to the " + worldName);
    // Here you would fade in HTML content specific to that project,
    // or change the Three.js scene entirely.
}

// 3. Render Loop
function animate() {
    requestAnimationFrame(animate);
    // Slowly rotate particles for ambient background movement
    particles.rotation.x += 0.001;
    particles.rotation.y += 0.001;
    renderer.render(scene, camera);
}
animate();