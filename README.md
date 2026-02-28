# AppHunter

Product Hunt-style static site using Tailwind CLI + vanilla JavaScript.

## Stack
- Tailwind CSS via CLI (`tailwindcss`)
- Vanilla JS for tabs, search, upvotes, and sorting
- No database

## Files
- `index.html` - UI and SEO metadata
- `script.js` - feed logic (tabs/search/votes)
- `src/input.css` - Tailwind input file
- `dist/output.css` - generated Tailwind output
- `tailwind.config.js` - Tailwind config/content scan
- `vercel.json` - Vercel static deployment config
- `robots.txt` and `sitemap.xml` - crawl support

## Setup
```bash
npm install
npm run build:css
```

## Dev
```bash
npm run dev:css
```

## Vercel deploy
1. Import this folder in Vercel
2. Framework preset: `Other`
3. Build command: `npm run build:css`
4. Output directory: `.`

## GitHub Pages deploy
1. Create a GitHub repo and push this project to the `main` branch.
2. In GitHub, open `Settings` -> `Pages`.
3. Set `Source` to `GitHub Actions`.
4. Pushes to `main` will run `.github/workflows/deploy-pages.yml` and publish the site.

## Before production
Replace `https://example.com` in:
- `index.html`
- `robots.txt`
- `sitemap.xml`
