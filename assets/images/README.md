# Local image slots

The site makes no external image requests. Optional local images can be added here:

- `anel-portrait.jpg` — shown in the home-page portrait frame.
- `project-ml.jpg` — optional artwork for the academic ML project.
- `project-lms.jpg` — optional artwork for the Mini-LMS project.
- `project-ux.jpg` — optional artwork for the interface review project.

Use your own images. The pages display built-in, CSS/SVG placeholders and do not
request optional image files until you enable a slot. After adding a file, add
`data-image-ready` to the corresponding `<img data-local-image="...">` element.
The image frame keeps its dimensions when an image is added, so replacing a
placeholder does not shift the layout. If an enabled file is missing or unreadable,
the placeholder remains visible.
