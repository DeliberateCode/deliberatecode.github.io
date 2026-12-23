# deliberatecode.github.io

Static site for [Deliberate Code](https://deliberatecode.github.io), hosted on GitHub Pages.

## Structure

```text
index.html             Home and project overview
system2/index.html     Current System2 workflow, capabilities, and installation
system2/install.sh     Legacy convenience installer endpoint for Claude Code
overlays/index.html    Overlay model, template, and Design Exploration example
pi-skills/index.html   System2-Pi-Skills guide
philosophy/index.html  “Fast Models, Slow Engineering” essay
css/site.css           Shared responsive light/dark styles
js/site.js             Shared navigation and copy-to-clipboard behavior
assets/                Brand and icon files
```

The site is plain HTML, CSS, and JavaScript with no build step. Keep GitHub Pages compatibility, use directory-based pages (`project/index.html`), and reuse the shared header/footer pattern.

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
- [System2-Pi-Skills](https://github.com/DeliberateCode/System2-Pi-Skills)

Do not promote older overlay repositories as current examples without re-auditing them.
