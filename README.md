# Kay Schmitteckert — technical portfolio

A static, English-language portfolio built with Astro and TypeScript. Published architectures and implementation work lead the page, followed by experience, engineering philosophy, education, and contact. Content is based on the supplied CV and portfolio brief.

## Local development

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro (usually http://localhost:4321).

```sh
npm run build
npm run preview
```

The production build includes TypeScript/Astro checks and writes only static assets to `dist/`. There are no backend services, analytics, tracking cookies, or third-party font requests. The chosen color theme is saved locally when browser storage is available.

## Content and design

- `src/data/profile.ts`: personal information, all project links, metrics, experience, expertise, and education.
- `src/pages/index.astro`: page structure, metadata, structured data, and lightweight interactions.
- `src/styles/global.css`: responsive layouts and light/dark theme tokens.
- `public/cv/Kay_Schmitteckert_Public_CV.pdf`: public two-page CV, without the private phone number.
- `public/social-preview.png`: 1200 × 630 social sharing image.

The 10,000+ architecture entry visits refer exclusively to **November 2026**, not a recurring monthly or annual figure. Collaborative projects and the co-authored publication are labeled accordingly. Project descriptions and links are supplied facts; destination availability can change independently.

The original `Kay_Schmitteckert_CV.pdf` stays local and is excluded from Git and the build. To regenerate the public version after updating that exact source layout, install Python's `pypdf` and run `python3 scripts/create-public-cv.py`. The script fails if the expected private-contact block changes; inspect both PDF pages before publishing an updated copy. `scripts/render-pdf.swift` can render PDFs using PDFKit on macOS.

## Browser verification

With Google Chrome installed, run:

```sh
npm run build
npm test
```

The check uses headless Chrome, verifies 320/390/768/1440 px layouts in both themes, runs axe WCAG AA checks, exercises project filters and saved theme preferences, and checks CV downloads, section links, SEO assets, and the page without JavaScript. Screenshots are written to the ignored `tmp/screenshots/` directory. Generate the sharing image with `npm run social-preview` and rebuild afterward.

## Publish on GitHub Pages

The public repository is **`kay-schmitteckert/kay-schmitteckert.github.io`**. The website address is **https://kay-schmitteckert.github.io/**. GitHub Pages uses **GitHub Actions** as its deployment source.

The included `.github/workflows/deploy.yml` builds and deploys after a push to the repository's `main` branch; it also supports manual runs from Actions.

This local checkout retains the original `origin` remote. The `pages` remote points to the public portfolio repository. The local `portfolio` branch starts a fresh public history, excluding the previous repository's commits and their private author email. To publish updates from this branch:

```sh
git add -A
git -c user.name='Kay Schmitteckert' -c user.email='72558779+kay-schmitteckert@users.noreply.github.com' commit -m 'Update portfolio'
git push pages HEAD:main
```

The deployment automatically derives the owner and base path from `GITHUB_REPOSITORY`. It also supports repository sites such as `https://kay-es.github.io/about/`.

For a custom domain, supply `SITE_URL` in the build environment and add the corresponding `public/CNAME`. Set `BASE_PATH=/` when the custom domain serves the site from its root.

Test a repository subpath locally:

```sh
GITHUB_REPOSITORY=kay-es/about npm run build
TEST_BASE=/about/ npm test
```

Run a normal `npm run build` afterward to restore the default root deployment output.
