# deliberatecode.github.io

Static site for [Deliberate Code](https://deliberatecode.ai), served by Cloudflare. The `gh-pages` branch only redirects the old GitHub Pages address.

## Structure

```text
index.html             Home and project overview
system2/index.html     Current System2 workflow, capabilities, and installation
system2/install.sh     Legacy convenience installer endpoint for Claude Code
overlays/index.html    Overlay model, template, and Design Exploration example
philosophy/index.html  “Fast Models, Slow Engineering” essay
css/site.css           Shared design tokens, components, and responsive layout
js/site.js             Mobile menu, harness filter, and copy buttons
assets/                Wordmark, brand, and icon files
wrangler.jsonc         Cloudflare static asset configuration
```

The site is plain HTML, CSS, and JavaScript with no build step. Use directory-based pages (`project/index.html`), and reuse the shared header/footer pattern.

## Local preview

From the repository root:

```bash
python3 -m http.server 8080
```

Open <http://localhost:8080/>. Do not open pages directly with `file://`; root-relative navigation expects an HTTP server.

## Content sources

Product copy and commands should be checked against the current default branches and public documentation for:

- [System2](https://github.com/DeliberateCode/System2)
- [System2 Overlay Template](https://github.com/DeliberateCode/System2-OverlayTemplate)
- [System2 Design Exploration](https://github.com/DeliberateCode/System2-Design-Exploration)

Do not promote older overlay repositories as current examples without re-auditing them.
