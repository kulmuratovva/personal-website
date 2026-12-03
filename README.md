# Personal Portfolio Website

A static, trilingual portfolio with pages for Home, Education, Projects, Certificates, and About & Contact, plus a custom `404.html` page. The site supports Kazakh (`ҚАЗ`), Russian (`РУС`), and English (`EN`), with light and dark themes.

## Features

- Responsive pages built with semantic HTML, CSS, and vanilla JavaScript.
- Local `KZ_Unbounded` font weights and `DelaGothicOne`; no external font or framework requests.
- Language switching and theme preference persistence where browser storage is available.
- Expandable course details, project screenshot carousels, and an image lightbox with previous/next navigation.
- Certificate image previews with zoom controls and links to the corresponding PDF files.
- A client-side contact form that validates input and prepares a user-initiated `mailto:` draft; it does not submit form data to a server.
- Local images and assets, with visible fallbacks when optional media cannot load.
- Reloading a secondary page returns to Home; reloading Home returns to the top.

## Project Structure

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
│   ├── fonts/
│   ├── images/
│   ├── projects-files/
│   └── certificates/
│       └── previews/
└── docs/
    └── diagrams/
```

`content.js` contains the local translations. `i18n.js` applies translated text and accessible labels. `app.js` handles themes, navigation, galleries, lightboxes, media fallbacks, and the contact form. `reload-guard.js` handles scroll restoration and reload behavior.

## Run Locally

From the repository root, start a local static server:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). The site also uses relative paths and can be opened from `index.html` with a `file://` URL.

## Deploy to GitHub Pages

1. Push the site files and required `assets/` directories to a GitHub repository.
2. In the repository settings, open **Pages** and select the deployment branch and folder containing `index.html`.
3. Keep the HTML pages and shared CSS/JavaScript files together so their relative paths remain valid. Configure `404.html` as the not-found page if required by the hosting setup.

Check local media and linked PDF files before publishing. Only include assets intended for public display.
