# Agent Guidance - TSIS #01

These instructions apply to AI-assisted implementation, review, and testing throughout this repository.

## Project Scope & Architecture

- Maintain a multi-page static portfolio for Anel Kulmuratova: `index.html`, `education.html`, `projects.html`, `certificates.html`, `about-contact.html`, and `404.html`.
- Keep exactly four featured project entries: MiniLMS, EqualWork, SmartMed, and Animal Adoption Outcome Prediction. Show one to three genuine local interface screenshots per project from `assets/projects-files/`; do not present an illustrative mockup as a real product screenshot.
- Inspect local screenshots for personal names, addresses, account details, and other private data before displaying them. Redact or omit sensitive content and use only relative asset paths.
- Keep the Home portrait as a full-background hero image and the university photo on the Education page. Keep five rendered certificate preview images in `assets/certificates/previews/` alongside the original PDF files.
- Keep shared presentation and behavior in `styles.css`, `content.js`, `i18n.js`, and `app.js`. Use inline SVG markup for contact icons rather than runtime-only injection or external SVG `<use>` references.
- Use semantic HTML5, self-contained CSS, and vanilla JavaScript. Do not add external CDN frameworks, paid or externally requested fonts, or `fetch()` requests for external JSON.
- Preserve operation both on HTTPS static hosting and through `file://`. Use relative paths for local pages and assets. Local media must have a clear visible fallback if it fails to load.
- Keep shared controls and behavior consistent across all pages. Project screenshot galleries show one image at a time with localized previous/next controls and a lightbox; certificate previews open in a full-screen zoomable lightbox while their PDF links remain available. Reloading a secondary page redirects to `index.html`, but ordinary navigation must continue to work. Update `docs/diagrams/` and `README.md` when architectural or usage changes make their descriptions inaccurate.

## Privacy & Integrity Guardrails

- Never add phone numbers, home addresses, birth dates, student IDs, university grades or GPA, or teammates' personal names.
- Never fabricate commercial experience, project outcomes, metrics, qualifications, or other unverified claims. Describe coursework and individual roles accurately and modestly.
- For the EqualWork simulator work, describe only the supplied data-file scenario work under `dpg_sim_export/Data`; do not imply changes to the simulator's code, interface, structure, or logic.
- Do not add tracking, analytics, or unnecessary collection or transmission of visitor data. The contact form is client-side and prepares a user-initiated `mailto:` draft; do not imply that it sends or stores messages on the site.
- Treat user-provided details and repository content as sensitive. Do not send project material to external services.

## Quality, Accessibility & Ethical UX

- Maintain complete, natural KK, RU, and EN translation parity for visible text, page titles, `<html lang>`, placeholders, alternative text, and accessible names. When adding a translation key, provide it in all three dictionaries.
- Persist language and theme preferences in `localStorage` only inside `try/catch`, with usable in-page behavior when storage is unavailable. The initial theme must respect `prefers-color-scheme` when no saved preference exists.
- Preserve readable contrast in both themes: target WCAG AA contrast of at least 4.5:1 for text, and do not communicate state through color alone.
- Keep semantic landmarks and headings, accessible control names, accurate `aria-current`, `aria-pressed`, and `aria-expanded` states, and clearly visible `:focus-visible` outlines.
- Scroll reveals must fail open: content stays visible if `IntersectionObserver` is unavailable or errors, and motion respects `prefers-reduced-motion`.
- Avoid dark patterns, fake urgency, deceptive controls, intrusive prompts, or hidden material information. Keep choices clear and voluntary.

## Verification Checklist

Before completing a change:

1. Inspect the affected pages and shared code; check every changed relative page, script, stylesheet, image, and certificate path. Confirm media has a safe visible fallback and each project carousel contains one to three screenshots with exactly one visible at a time.
2. Check translation parity and verify that changing KK/RU/EN updates visible strings, `<html lang>`, `<title>`, ARIA labels, and active navigation as applicable. Check theme persistence, system-preference fallback, and the no-storage fallback.
3. Run the relevant pages from the repository root with `python -m http.server 8000`, then inspect browser console/network errors and interactions at `http://localhost:8000`. Also open the changed pages via `file://` and check for script errors, broken local resources, and usable navigation.
4. Check a narrow/mobile viewport for overflow, readable layouts, and mobile navigation behavior.
5. If the contact form or its shared scripts changed, test empty fields, malformed email, localized validation messages, and a valid submission's `mailto:` link. Confirm no request submits form data to a server.
6. Confirm all four project cards and their local screenshot paths, carousel arrows, captioned screenshot lightbox, certificate preview zoom/close/Escape behavior beside unchanged PDF links, and accessible localized GitHub, LinkedIn, and email icon links on every page.
7. Verify that ordinary navigation to secondary pages works and reloading a secondary page returns to `index.html` without a redirect loop.
8. Run available syntax, whitespace, and targeted checks relevant to the change. Report checks that could not be run; do not claim unverified results.
