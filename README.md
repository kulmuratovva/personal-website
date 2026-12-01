# TSIS #01 - Anel Kulmuratova Portfolio

A static, trilingual portfolio for Anel Kulmuratova, a third-year Information Systems student at KBTU focused on Data Analytics and Machine Learning.

## Project Overview & Goals

The site presents academic background, selected coursework, projects, certificates, interests, and contact options in Kazakh (KK), Russian (RU), and English (EN). Visitors can switch between day and night themes; the first visit follows the browser's color-scheme preference, and language/theme choices are saved in browser storage when available.

The implementation uses semantic HTML5, locally maintained CSS, and vanilla JavaScript. It avoids external frameworks, font requests, and JSON fetches. The static contact form validates input in the browser and prepares a `mailto:` draft; it does not submit form data to a server.

## Architecture & Directory Structure

```text
.
├── index.html                 # Home and portfolio overview
├── education.html             # Education, languages, and selected courses
├── projects.html              # Academic and team projects
├── certificates.html          # Cisco course list and local PDF links
├── about-contact.html         # Achievements, interests, goals, and contact form
├── 404.html                   # Trilingual not-found page
├── styles.css                 # Shared responsive styles and day/night themes
├── content.js                 # Local KK/RU/EN translation dictionaries
├── i18n.js                    # Applies translations and stores language choice
├── app.js                     # Shared theme, navigation, reveal, and form behavior
├── assets/
│   ├── icons.svg              # Custom SVG icon sprite with MIT notice
│   ├── images/                # Home portrait and instructions for project images
│   └── certificates/         # Linked certificate PDFs and usage notes
└── docs/
    └── diagrams/
        ├── component-architecture.mmd
        └── language-sequence.mmd
```

Each HTML page loads the same local `styles.css`, `content.js`, `i18n.js`, and `app.js`. `content.js` provides all translations as a JavaScript object. `i18n.js` updates visible strings, the document language and title, translated attributes, and the active navigation item. `app.js` handles the theme, mobile navigation, optional local images, scroll reveals, and client-side contact form. No page makes external JSON requests.

The home portrait and five certificate PDFs are local assets linked by relative paths. Project illustrations remain optional and use built-in SVG visuals until matching images are added and enabled as described in `assets/images/README.md`.

## Local Preview & Deployment

From the repository root, start Python's built-in static server:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) and navigate between the HTML pages. Alternatively, open `index.html` directly using a browser's `file://` URL. Language and theme storage is guarded; if browser storage is unavailable in that context, those controls still work for the current page.

For static hosting such as InfinityFree, upload the site files and `assets/` directory to the hosting document root (for example, `htdocs`). Keep the HTML pages and shared files together so their relative links resolve. Configure the host to use `404.html` as its not-found page if the hosting control panel supports custom error pages.

## Requirements & Quality Baseline

- **FR-01–FR-09:** Trilingual page content and shared navigation; language and theme controls; education, languages, courses, projects, certificates, achievements/interests/goals; contact links and validated mailto form; and a privacy statement.
- **NFR-01–NFR-06:** Static, dependency-light architecture; responsive layouts; local-file and static-host compatibility; graceful handling when storage, optional media, or reveal support is unavailable; and clear, maintainable shared scripts and styles.
- **Accessibility:** Semantic landmarks, keyboard-visible focus, labeled controls, active-page and pressed/expanded states, reduced-motion support, and a WCAG AA contrast target for text and controls.
- **Privacy:** Do not add student identifiers, birth dates, phone numbers, home addresses, grades/GPA, or teammates' names. The site has no tracking cookies or server-side form collection. Language and theme preferences may be stored locally in the visitor's browser.

## License

The custom SVG icon sprite includes an MIT License notice in `assets/icons.svg`. A repository-wide `LICENSE` file is not currently present; add one if the project is to be distributed under a single license.
