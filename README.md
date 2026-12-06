# NexFlow

A static landing page for NexFlow, a planned n8n workflow template library by Mesopotamia AI. No backend, dependencies or build step required. The site is in English and the workflow cards are previews, not downloadable templates.

## GitHub Pages
1. Create a public repository (for example `nexflow`).
2. Extract the ZIP and upload its contents, keeping the `assets/` and `icons/` directories intact. `index.html` must be at the root of the repository.
3. Commit to `main`. In Settings → Pages, set Source to Deploy from a branch, select `main` and `/ (root)`, and save.
4. Open the HTTPS link displayed by GitHub Pages. Example: `https://YOUR-USERNAME.github.io/nexflow/`.
5. Use the Install app button. On iOS use Safari → Share → Add to Home Screen. Browser support varies.

## Local preview
In PowerShell, open the project folder and run:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/`. Do not open index.html directly via file:// when testing PWA features.

## Updating
Modify HTML/CSS/JS and commit again. For offline assets, bump `v1` in `sw.js` when deploying changes. After the service worker finishes installing, the cached landing page works offline. The first visit requires internet. No analytics, external fonts, third-party scripts or credentials are included.
