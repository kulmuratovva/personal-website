# Local image assets

`portrait.jpg` is the optimized, browser-compatible image displayed in the home-page
hero. The original HEIC source is retained as `portrait.heic`. The frame has a
built-in fallback, so the layout remains intact if the JPEG is unavailable.

Optional project artwork may be added here using these paths:

- `project-ml.jpg`
- `project-lms.jpg`
- `project-ux.jpg`

The project pages keep their built-in SVG visuals until matching local files are
added and enabled with `data-image-ready` on the corresponding image element.
Only add images you have permission to publish.
