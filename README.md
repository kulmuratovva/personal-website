<div align="center">

# Anel Kulmuratova — Personal Portfolio

An editorial, trilingual portfolio for exploring projects, education, and creative work.

![Languages: ҚАЗ · РУС · EN](https://img.shields.io/badge/Languages-%D2%9A%D0%90%D0%97%20%C2%B7%20%D0%A0%D0%A3%D0%A1%20%C2%B7%20EN-1b4332?style=for-the-badge&labelColor=202723)
![Tech stack: HTML5 · CSS3 · JavaScript](https://img.shields.io/badge/Tech%20Stack-HTML5%20%C2%B7%20CSS3%20%C2%B7%20JavaScript-2d6a4f?style=for-the-badge&labelColor=202723)
![Day and night themes](https://img.shields.io/badge/Theme-Day%20%26%20Night-1b4332?style=for-the-badge&labelColor=202723)
![GitHub Pages ready](https://img.shields.io/badge/Status-GitHub%20Pages%20Ready-2d6a4f?style=for-the-badge&labelColor=202723)

<br>

<a href="https://kulmuratovva.github.io/personal-website/"><strong>Live Demo ↗</strong></a>

</div>

## Pages

| Page | File | Highlights |
| --- | --- | --- |
| Home | [`index.html`](index.html) | Introduction, portrait, and site overview |
| Education | [`education.html`](education.html) | Education, languages, and expandable course details |
| Projects | [`projects.html`](projects.html) | Four projects, screenshot carousels, and image lightbox navigation |
| Certificates | [`certificates.html`](certificates.html) | Certificate previews, zoom controls, and PDF links |
| About & Contact | [`about-contact.html`](about-contact.html) | Interests, goals, and a client-side contact form |
| Not Found | [`404.html`](404.html) | Custom trilingual error page |

## Features

- Switch between Kazakh (`ҚАЗ`), Russian (`РУС`), and English (`EN`).
- Choose Day or Night theme; preferences are saved when browser storage is available.
- Locally hosted `KZ_Unbounded` typefaces and `DelaGothicOne`, with no external font or framework dependencies.
- Expand course details and browse project screenshots with carousel controls and a zoom modal with previous/next navigation.
- Preview certificates with zoom controls or open the corresponding PDF.
- Use the contact form to validate details and prepare a `mailto:` draft in your email application; the site does not submit or store form data.
- Browse local media with visible fallbacks when optional assets cannot load.
- Reloading a secondary page returns to Home; reloading Home returns to the top.

<details>
<summary><strong>Project structure</strong></summary>

```text
.
├── index.html
├── education.html
├── projects.html
├── certificates.html
├── about-contact.html
├── 404.html
├── styles.css
├── content.js
├── i18n.js
├── app.js
├── reload-guard.js
├── assets/
│   ├── icons.svg
│   ├── fonts/
│   ├── images/
│   ├── projects-files/
│   └── certificates/
│       └── previews/
└── docs/
    └── diagrams/
```

`content.js` stores the local translations. `i18n.js` updates translated content and accessible labels. `app.js` manages themes, navigation, galleries, lightboxes, media fallbacks, and the contact form. `reload-guard.js` handles scroll restoration and reload behavior.

</details>

<details>
<summary><strong>Local preview &amp; GitHub Pages deployment</strong></summary>

### Run locally

From the repository root, start Python's static server:

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). The site also uses relative paths and can be opened locally through `index.html` with a `file://` URL.

### Deploy

1. Push the site files and required `assets/` directories to the GitHub repository.
2. In **Settings → Pages**, choose the deployment branch and folder containing `index.html`.
3. Keep the HTML pages and shared CSS/JavaScript files together so relative paths resolve. Configure `404.html` as the not-found page if needed.

The [Live Demo](https://kulmuratovva.github.io/personal-website/) link above will work once GitHub Pages is enabled for the repository. Check local media and linked PDF files before publishing, and include only assets intended for public display.

</details>
