# THOUGHTSCAPE — An atlas of ideas

An interactive Three.js experience that turns the process of developing an idea into a navigable 3D field.

## Run it

This project uses browser ES modules and CDN-hosted Three.js / GSAP, so run it through a local web server rather than opening `index.html` directly.

### Python

```bash
cd thoughtscape-3d
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Explore

- Drag to orbit the 3D field; scroll to zoom.
- Select any floating node or use the bottom stage navigator to move through the six idea stages.
- Select the central sculpture or open **Equation lab** to modify its live GLSL deformation.
- Use **Add a thought** to create a new connected node in the scene.
- Use **Overview** or press `Home` to return to the full field. `←` / `→` move between selected nodes; `Esc` closes overlays.

## Technical notes

- Three.js 0.160.0, OrbitControls, and GSAP 3.12.5 are loaded from public CDNs.
- The central sculpture is deformed in a custom vertex shader. Amplitude, frequency, and interference are live uniforms.
- Concept nodes, connection curves, moving signal particles, and projected DOM labels are generated in JavaScript.
- No backend or API key is required. An internet connection is needed to load the CDN libraries and Google Font.
