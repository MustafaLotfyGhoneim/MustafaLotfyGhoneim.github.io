# Mustafa Lotfy — Developer Portfolio

A modern, responsive, single-page portfolio for **Mustafa Lotfy**, Senior .NET Backend Developer. Built with plain **HTML, CSS, and JavaScript** — no build step, no framework, no backend — so it deploys anywhere static, including **GitHub Pages**.

**Features**

- Mobile-first, fully responsive layout
- Dark & light mode (respects system preference, remembers your choice)
- Smooth scrolling, scroll-reveal animations, animated stat counters
- Sticky glass navigation with active-section highlighting
- Certificate gallery with click-to-open modal previews
- Frontend-only contact form (opens the visitor's email app)
- SEO-ready: semantic HTML, meta description, Open Graph tags, and JSON-LD structured data
- Accessible: keyboard focus states, skip link, reduced-motion support
- Font Awesome icons + Google Fonts (Space Grotesk, Inter, JetBrains Mono)

---

## Folder structure

```
portfolio/
├── index.html                     # All page content and markup
├── styles.css                     # Design system, layout, components, responsive rules
├── script.js                      # Theme toggle, nav, animations, modal, form
├── README.md                      # This file
└── assets/
    ├── profile.jpg                # Your portrait (hero + profile card)
    ├── og-image.png               # Social share preview (1200×630)
    ├── Mustafa-Lotfy-CV.pdf       # Downloadable resume
    └── certificates/
        ├── iti-dotnet-track.jpg
        ├── linkedin-learning-csharp.png
        ├── linkedin-csharp-oop.png
        ├── linkedin-javascript.png
        └── iti-upwork-freelancer.jpg
```

---

## Deploy to GitHub Pages

1. **Create a repository.** For a personal site at `https://<username>.github.io`, name the repo exactly `<username>.github.io`. Any other name works too — it will just live at `https://<username>.github.io/<repo>/`.

2. **Add the files.** Upload everything in this folder to the repository root (`index.html` must be at the top level, not inside a subfolder).

   Using the terminal:
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Add portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```

3. **Turn on Pages.** In the repo, go to **Settings → Pages**. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose branch **main** and folder **/(root)**, then **Save**.

4. **Wait ~1 minute**, then visit your URL:
   - `https://<username>.github.io/` (if the repo is named `<username>.github.io`), or
   - `https://<username>.github.io/<repo>/`

5. **Update the canonical URL.** In `index.html`, replace the placeholder domain `https://mustafalotfyghoneim.github.io/` in the `<link rel="canonical">`, the Open Graph `og:url`, and the JSON-LD `url` with your real Pages URL so previews and SEO point to the right place.

> Tip: after any change, `git commit` + `git push` and GitHub Pages redeploys automatically.

---

## How to update the content later

Everything is plain text — open the files in any editor and change what you need.

### Text (name, headline, summary, experience, projects, education)
All copy lives in **`index.html`**, grouped under clearly labelled `<!-- SECTION -->` comments (`HERO`, `ABOUT`, `SKILLS`, `EXPERIENCE`, `PROJECTS`, `CERTIFICATES`, `EDUCATION`, `CONTACT`). Edit the text between the tags.

### Contact links
Search `index.html` for these and replace them everywhere they appear:
- Email: `mustafalotfyg@gmail.com`
- LinkedIn: `https://www.linkedin.com/in/mustafalotfy`
- GitHub: `https://github.com/MustafaLotfyGhoneim`

### Photo
Replace `assets/profile.jpg` with your own image (keep the same filename, or update the `src` in the hero `<img>`). A portrait around 375×450 px works best.

### Resume / CV
Replace `assets/Mustafa-Lotfy-CV.pdf`. If you rename it, update the two `href="assets/Mustafa-Lotfy-CV.pdf"` links (nav + hero).

### Skills
In the **SKILLS** section of `index.html`, each category is a `<article class="skillcard">`. Add or remove a `<span>` inside `.tags` to change the chips. To add a new category, copy a whole `skillcard` block and change the icon class (any [Font Awesome](https://fontawesome.com/icons) name) and title.

### Certificates
Add the image to `assets/certificates/`, then copy one `<button class="cert" …>` block in the **CERTIFICATES** section and update:
- `data-img`, and the inner `<img src>` → path to the new image
- `data-title`, `data-org`, `data-date` → shown in the popup and card

The modal popup wires itself up automatically from those `data-*` attributes.

### Social preview image
Replace `assets/og-image.png` (1200×630 px recommended) to change how the site looks when shared on LinkedIn, X, or WhatsApp.

### Colors
The whole palette is defined by CSS variables at the top of **`styles.css`** under `:root`, `html[data-theme="dark"]`, and `html[data-theme="light"]`. Change `--accent` / `--accent-soft` to re-skin the entire site.

---

## Run locally

Just open `index.html` in a browser. For the certificate images and fonts to behave exactly as in production, serve it over a local server:

```bash
# Python
python3 -m http.server 8080
# then open http://localhost:8080
```

---

## Credits

- Fonts: Space Grotesk, Inter, JetBrains Mono (Google Fonts)
- Icons: Font Awesome 6
- Design & build: single-page static site, hand-authored HTML/CSS/JS

© Mustafa Lotfy. Content and certificates belong to Mustafa Lotfy.
