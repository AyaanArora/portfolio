# Ayaan Arora Portfolio

A responsive personal portfolio for Ayaan Arora, a Computer Science student at Manipal University Jaipur exploring AI through supervised-learning projects.

## Live content

The site includes:

- About, education, projects, skills, and contact sections
- Crop Classifier and Model Wars project links
- Responsive layout, keyboard navigation, and reduced-motion support
- Contact icons that reveal their destination on hover or keyboard focus

## Project structure

```text
ayaan-portfolio/
├── dist/
│   ├── index.html          # Page structure and content
│   ├── styles.css          # Design, layout, and responsive styles
│   ├── script.js           # Scroll effects and active navigation
│   └── assets/             # Portrait and favicon
├── preview.mjs             # Local preview server
├── export-preview.mjs      # Creates a single-file offline preview
├── README.md               # This public project guide
└── NOTES-FOR-AYAAN.md      # Personal learning guide
```

## Run locally

This is a static website with no packages to install. You only need Node.js.

```bash
node preview.mjs
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173) in your browser. Stop the server with `Ctrl + C` when you are done.

## Make changes

- Update page text and links in `dist/index.html`.
- Update colours, typography, layout, and hover effects in `dist/styles.css`.
- Update reveal and navigation behaviour in `dist/script.js`.
- Replace the portrait in `dist/assets/ayaan-arora.jpg` if you want a new photo.

## Offline preview

To create one HTML file that includes the site’s CSS, JavaScript, and portrait:

```bash
node export-preview.mjs
```

It writes `ayaan-portfolio-preview.html` one folder above this project.

## Publishing

This project can be deployed as a static site on GitHub Pages, Netlify, Vercel, or another static host. For GitHub Pages, use a GitHub Actions workflow to publish the `dist` folder, or copy the finished static files into a `docs` folder and select `/docs` in the Pages settings.

## Notes

The project includes a personal portrait and contact links. Review those details before making the repository public.
