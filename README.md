# Soley Moley Swap

A responsive front-end footwear resale prototype by **William Alexander Concepcion**.

**Live demo:** https://soley-moley-swap-william.pottednectarine128.chatgpt.site

**Six-minute video:** https://soley-moley-swap-william.pottednectarine128.chatgpt.site/docs/Soley_Moley_Swap_Demo.mp4

## What it does

- Browse 26 fictional sample listings across 24 brands and nine represented shoe categories.
- Search by name, brand, or style.
- Combine brand, shoe type, sizing group, US size, condition, and maximum-price filters.
- Sort by featured, price low to high, price high to low, or newest.
- Open product details with full image and detail-crop controls.
- Save or remove favorites and retain them after reloading the same website in the same browser.
- Create a local listing with live preview and input validation, including a new brand if needed.
- Add sneakers, runners, boots, sandals, loafers, clogs, basketball shoes, hiking shoes, dress shoes, flats, heels, slippers, slides, cleats, work shoes, or other styles.
- Delete a user-created local listing from its details dialog.

## Run locally

No build step, package installation, API key, or framework is required.

1. Extract the ZIP and open this folder in VS Code.
2. Use VS Code Live Server to open `index.html`, **or** run `python3 -m http.server 8000` in this folder.
3. Visit `http://localhost:8000/` in a modern browser.

Use HTTP or HTTPS so local storage behaves consistently across pages. Opening files directly with `file://` is less reliable. Use the same origin and port when returning to saved items.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Home, categories, featured products, how it works |
| `browse.html` | Catalog, filters, sorting, empty results |
| `favorites.html` | Saved pairs and empty favorites state |
| `sell.html` | Form, constraints, feedback, live preview |
| `styles.css` | Shared visual system and responsive media queries |
| `data.js` | Fictional sample inventory |
| `app.js` | Shared rendering, filtering, dialog, favorites, listing logic |
| `assets/images/` | Local photographs, category illustrations, fallback image |
| `assets/credits.txt` | Image source URLs and asset notes |
| `docs/` | Final PDF, slides PDF, demo video, captions, narration script, test checklist |
| `tests/check_project.py` | Static link, asset, ID, label, and JS syntax checks |
| `.github/workflows/static-checks.yml` | GitHub Actions syntax checks |
| `SUBMISSION_GUIDE.md` | Public GitHub and GitHub Pages instructions |

## Technologies and implementation

Semantic HTML supplies document landmarks and associated labels. CSS Grid and Flexbox provide layout. Media queries at 1050px, 760px, and 390px adapt the layout. The website uses system fonts and bundled catalog images.

Vanilla JavaScript uses DOM events, `Array.filter`, `Array.sort`, `Set`, `JSON`, `URL`, native `<dialog>`, and `localStorage`. Card creation is reused by the catalog, saved page, and preview. User strings use `textContent`, not HTML insertion.

### Browser storage

- `soleyMoley.listings.v1` stores validated user-created listing objects.
- `soleyMoley.favorites.v1` stores favorite listing IDs.

Storage is specific to the current browser and origin. Clearing browser data removes local changes. Private browsing or browser restrictions may prevent persistence. Storage writes report failure rather than claiming success. The `storage` event updates other open tabs.

To reset a classroom demo, remove these two keys in the browser's developer tools under Application/Storage > Local Storage. Do not clear unrelated browser data.

## Scope and limitations

This is an educational front-end prototype, not a working commerce platform. Samples are not real offers. Prices, conditions, and sizes are fictional. Some pictures are illustrative category drawings and do not depict an exact branded model. Names do not imply brand endorsement.

The demo does **not** include shared inventory, logins, payments, shipping, contacting sellers, or authenticity verification. Local listings are visible only in the browser that created them. Other brands can be entered in the listing form. An unlimited worldwide product catalog would require real inventory and a backend.

Photo URLs for new listings must use HTTPS and are loaded from their original host. Broken images use the bundled fallback. Do not put private contact details or secrets in descriptions or URLs.

## Checks

Run `python3 tests/check_project.py` (Python 3 and Node.js required for this development check).

Browser checks in Chromium covered combined filters, sort, no results/reset, native dialog and Escape, favorites after reload, adding and deleting a local listing, HTTPS image validation, and responsive navigation. Responsive screenshots reviewed 390px and 820px iframe viewports and a desktop view. Firefox, Safari, physical-device touch behavior, and a full accessibility audit have not been completed.

## Demo materials

- `docs/Final_Project_Documentation.pdf` summarizes scope, audience, implementation, UX, challenges, testing, and lessons.
- `docs/Presentation_Slides.pdf` provides an eight-scene presentation.
- `docs/Soley_Moley_Swap_Demo.mp4` is a six-minute slide-based walkthrough using captured site states, synthetic narration, and captions. It is not a continuous screen recording or the author's recorded voice.
- `docs/Demo_Captions.srt` supplies a separate subtitle file.
- `docs/Demo_Script.md` supplies a narration script with time cues.

An editable presentation is also supplied in the ChatGPT conversation. Export it as PowerPoint if your instructor requests a `.pptx` file, then add that file to this repository. Review the reflection and narration before presenting them as your own learning experience.

## Public GitHub and GitHub Pages

Follow `SUBMISSION_GUIDE.md`. Keep `index.html` at the repository root. The optional GitHub Pages URL will be generated by GitHub after you enable Pages. Do not submit the temporary localhost preview URL.

## Learning resources

- HTML: https://developer.mozilla.org/en-US/docs/Web/HTML
- CSS Grid: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout
- JavaScript: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- localStorage: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
- dialog: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog
- GitHub Pages: https://docs.github.com/en/pages

## Image credits

See `assets/credits.txt`. Photography comes from the listed Unsplash image sources. Category SVGs, the fallback illustration, and the favicon are original project assets.
