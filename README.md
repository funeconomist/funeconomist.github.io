# funeconomist.github.io

Personal site for [Gary Vartanian](https://funeconomist.github.io/): research, data products, and projects.

**Live:** https://funeconomist.github.io/

## Adding a new project

Append an object to `assets/projects.json`. No code changes required.

```jsonc
{
  "id": "my-new-project",            // unique slug
  "title": "Project title",
  "tagline": "One-sentence pitch.",
  "year": "2026",
  "tags": ["Python", "GIS", "..."],
  "thumb": "assets/my-project-thumb.png",   // optional, 4:3 image
  "live_url": "https://...",                // optional
  "repo_url": "https://github.com/...",     // optional
  "headline_stat": {                        // optional, featured only
    "value": "12 sites · 4.3M people",
    "label": "covered"
  },
  "summary": "Two or three sentences for the featured card.",
  "featured": false,                        // set true to promote to hero
  "embed_url": "https://..."                // optional iframe embed
}
```

Research, Products, About, and Contact are plain HTML in `index.html`. The Projects section is rendered by `assets/projects.js` at load time from `projects.json`. Designed so adding a project is a 30-second JSON edit.

## Structure

```
.
├── index.html              # single page
├── assets/
│   ├── styles.css          # design system + responsive layout
│   ├── projects.js         # renders project cards from JSON
│   ├── projects.json       # ← edit this to add projects
│   └── *.png               # thumbnails
└── archive/
    └── exercise.html       # legacy 2023 page (preserved)
```

No build step. No framework. Push to `main` and GitHub Pages serves it.
