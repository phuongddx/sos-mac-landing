# SOS Mac landing

Static marketing site for [SOS Mac](https://github.com/phuongddx/sos-mac) — a careful, Trash-only cleaner for macOS 14+ (Apple Silicon).

- Plain HTML/CSS/JS. No framework, no build step required.
- Pages: `/` (landing), `/privacy/`, `/support/`.
- Assets and links are relative, so the site works at a root domain and under a project path such as `/sos-mac-landing/`.
- `main` stays release-ready; site changes land through pull requests.

## Local preview

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## CI

`.github/workflows/ci.yml` validates HTML, checks internal links, and packages the site into an artifact on every pull request and push to `main`.

`.github/workflows/pages.yml` deploys to GitHub Pages, but is manual-only (`workflow_dispatch`) and disabled until it is deliberately turned on.
