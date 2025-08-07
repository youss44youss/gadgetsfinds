# GiftGenius-style static site with Decap CMS (Eleventy)

This starter includes an Eleventy static site and Decap CMS admin so you can manage product markdown files in `products/` via a web UI.

### Quick local steps
1. Install Node 18+ and Git.
2. Unzip, `cd` into the project folder.
3. Install dependencies: `npm ci`
4. Dev server: `npm start`
5. Build for production: `npm run build` (output in `dist/`)

### Deploy
- Use the included GitHub Actions workflow to build and deploy to `gh-pages`, or deploy the `dist/` folder to Netlify (recommended for Decap login).