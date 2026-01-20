# Acme Projects — Static Website

This repository contains a production-ready static website template for a property/project company.

Quick start (serve locally):

```bash
python -m http.server 8000
# then open http://localhost:8000
```

Notes:
- Project data is provided in `data/projects.json` and rendered dynamically by `assets/js/projects.js`.
- Update `data/projects.json` externally (e.g. Microsoft Power Automate) to change listings.
- Microsoft Form iframe URLs are placeholders — replace with your real form embed links.