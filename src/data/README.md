# Gallery data

- **`gallery.defaults.json`** — Committed sample manifest. Used when you have no local override.
- **`gallery.json`** — Optional, **gitignored**. Copy the defaults to customize without forking the whole repo:

```bash
cp src/data/gallery.defaults.json src/data/gallery.json
```

Then edit `gallery.json` (paths under `public/`, CDN URLs, tags, etc.). The app loads `gallery.json` when present at build time; otherwise it uses `gallery.defaults.json`.
