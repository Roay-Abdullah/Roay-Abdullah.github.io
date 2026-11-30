# Roy Muhammad Abdullah · Portfolio

Personal portfolio presenting my work in CI/CD, containers and Kubernetes, and security hardening, along with selected projects and experience.

**Live site:** <https://roay-abdullah.github.io/>

## Highlights

- Scroll-driven layout with pinned sections and spring-based motion
- Animated cards illustrating a delivery pipeline, a Kubernetes cluster and server hardening
- Full-screen project showcase with rotating previews and links to the source
- Floating navigation menu that jumps to any section
- Keyboard navigation through projects: arrow keys, Page Up and Page Down, Space and number keys
- Stacked layout for phones, short windows and visitors who prefer reduced motion

## Built with

HTML, CSS and vanilla JavaScript, with [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling. There is no framework and no build step. Fonts and libraries are served from this repository.

## Getting started

```bash
git clone https://github.com/Roay-Abdullah/Roay-Abdullah.github.io.git
cd Roay-Abdullah.github.io
python3 -m http.server 8123 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8123>.

## Project structure

| Path | Purpose |
|---|---|
| `index.html` | Page shell and metadata |
| `css/style.css` | Styling for both layouts |
| `js/content.js` | All text and links |
| `js/parts.js` | Section components |
| `js/mockups.js` | Animated cards and project previews |
| `js/app.js` | Layout and scroll choreography |
| `js/notch.js` | Navigation menu |
| `js/core.js` | Easing, springs and shared helpers |
| `assets/` | Fonts, images and third-party libraries |

## Editing content

All text on the page lives in [`js/content.js`](js/content.js): the hero, About section, offerings, projects, experience and contact links.

| Task | How |
|---|---|
| Add a project | Copy a block in `projects`. Numbering, the side menu and scroll length update automatically. |
| Add a screenshot | Save a `.webp` file in `assets/projects/`, then add `img('file-name', 'description')` to the project's `slides`. |
| Link text to a preview slide | Write `[label](2)` inside a project bullet. |
| Colour a new technology tag | Add it to `TECH` in `js/parts.js`. Unlisted tags appear grey. |

## Deployment

The site is hosted on GitHub Pages from the root of the `main` branch. Every push to `main` publishes the latest version.

## Responsive behaviour

Windows of at least 900 × 500 pixels use the pinned, scroll-choreographed layout. Smaller screens and reduced-motion preferences use the stacked layout.

## Third-party assets

| Asset | Licence |
|---|---|
| [Archivo](https://github.com/Omnibus-Type/Archivo) | [SIL Open Font License](assets/fonts/LICENSE-archivo.txt) |
| [Figtree](https://github.com/erikdkennedy/figtree) | [SIL Open Font License](assets/fonts/LICENSE-figtree.txt) |
| [Anton](https://github.com/googlefonts/AntonFont) | [SIL Open Font License](assets/fonts/LICENSE-anton.txt) |
| [Lenis](https://github.com/darkroomengineering/lenis) | [MIT License](assets/vendor/LICENSE-lenis.txt) |
