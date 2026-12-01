# stevenbeijer.com

Website for Steven A.J. Beijer – "in the loop translations". Plain HTML, no build step. Push to `main` and GitHub Pages publishes it within a minute or two.

## Files

- `index.html` – homepage (approach, services, how it works, about, contact)
- `examples.html` – Dutch/English translation traps page
- `nl/index.html` – Dutch version of the homepage (links to the English Examples page); keep it in step with `index.html`
- `sitemap.xml`, `robots.txt` – help search engines find all pages; add any new page to `sitemap.xml`
- `style.css` – all styling, shared by both pages; colours are set once at the top
- `typewriter.js` – draws and animates the typewriter in the “Human in the loop” section on both homepages; its idioms are listed near the top (`IDIOMS`), its styles are under “Typewriter” in `style.css`
- `images/steven.jpg` – portrait in the About section
- `favicon.svg` – browser-tab icon
- `fonts/` – self-hosted Spectral (text) and Public Sans (menu, buttons, small labels), both under the SIL Open Font License; no Google Fonts requests
- `CNAME` – tells GitHub Pages to serve the site on stevenbeijer.com (do not delete)

## Common edits

- Text: edit it directly in `index.html` or `examples.html`.
- New example: copy one `<article class="example">…</article>` block in `examples.html` and change the text.
- Accent colour: change `--pen` (and `--pen-dark` for hover) at the top of `style.css`. The logo line takes its colour from the stylesheet; `favicon.svg` has its own copy of the colour.
- Translation examples (homepage hero and `examples.html`) use `<s>` for the word-for-word version and `<mark>` for the good English.
- Email address: search for `stevenajbeijer@gmail.com` – it appears in several buttons and in the structured data on all three pages.
- After changing `style.css`, raise the number in `style.css?v=…` in `index.html`, `examples.html` and `nl/index.html`, so visitors' browsers load the new styles instead of an old cached copy.
