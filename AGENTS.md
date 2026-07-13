# LOMAS Gym

Static website (HTML5 + CSS3 + vanilla JavaScript). No build system, no package manager, no runtime dependencies. See `README.md` for page/structure overview.

## Cursor Cloud specific instructions

- This is a fully static site. There is nothing to build or compile; serve the files directly.
- Run the dev server from the repo root: `python3 -m http.server 8080`, then browse `http://localhost:8080/index.html`. Python 3 is preinstalled.
- There is no lint or automated test suite configured. "Testing" means loading the pages in a browser and exercising the registration form (`contacto.html`), whose validation lives in `js/validation.js`.
- The GitHub Pages workflow (`.github/workflows/pages.yml`) uploads the repo root as-is; there is no build step to keep in sync.
