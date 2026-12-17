# HTML & Frontend Experiments

A collection of HTML, CSS, JavaScript, 3D/WebGL, and interactive UI experiments and mini-projects.

## Folders & Projects

* **`3d-animation/`** – 3D animations, shader experiments (`godglsl.html`, `moutainglsl.html`, `waterglsl.html`), gesture scrolling, and visual demos.
* **`3d-home/` & `3d-home-portfolio/`** – 3D home scene and portfolio experiments built with JavaScript modules (`app.js`, `buildHome.js`, `textures.js`, `skillsData.js`).
* **`3d-whale/`** – 3D whale scene experiments (`index.html`, `index2.html`).
* **`fanta/`** – Interactive/3D Fanta landing pages and model viewer (`fanta_can.glb`, `3d.html`, `fanta.html`).
* **`frontend of ai/`** – AI frontend interface experiment (`ai.html`, `ai-style.css`, `ai-script.js`).
* **`kanban/`** – Kanban board UI and script (`index.html`, `kscript.js`, `kstyle.css`).
* **`keyboardweb/`** – Interactive keyboard web experiment with frame sequences and styling.
* **`perfume/`** – Perfume showcase page (`index.html`).
* **`script/`** – Form styles/layouts and blur-effect scripts (`blureffect/`).
* **`sectionscroller/`** – Multi-section scroll experiments (`index.html` through `index5.html`).
* **`thoughtscape-3d/`** – 3D Thoughtscape experiment (`index.html`).
* **`todo/`** – To-do list web app (`index.html`).
* **`web-scale/`** – Web-scale layout and scroll/interaction experiments (`index.html` through `index6.html`).
* **`assets/` & `images/`** – Shared media assets, fonts, images, and 3D/video files.
* **`Frontend/`** – Nested frontend directory.

## Root HTML, CSS & JS Demos

The root directory includes standalone practice pages and UI prototypes such as `index.html` (and `index1.html`–`index17.html` / `index17v1`–`v4`), `admin.html` / `admin.css` / `admin.js`, `netflix.html` / `netflixstyle.css`, `jsp.html` / `jspstyle.css`, `toggle.html` / `tooglescript.js` / `tooglestyle.css`, `animation1.html`, `create.html`, `launch.html`, `product.html`, `remove.html`, `search-results.html`, `site.html`, `speggite.html`, and `upgrade.html`.

## Running Locally

Because several folders use ES modules, shaders, or local assets (`assets/`, `images/`, `.glb` models, image frames), serve the folder over a local HTTP server rather than opening `index.html` directly via `file://`:

```bash
# Using Python
python -m http.server 8000

# Or using Node.js (npx)
npx serve .
