# Consulting firm website

A one-page website for an IT consulting, software and cyber security firm in Mauritius. Plain HTML, CSS and JavaScript, with no build step and no outside scripts, fonts or trackers.

## Run it

Open `index.html` in a browser, or run `python -m http.server` in this folder and visit http://localhost:8000.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The homepage |
| `privacy.html` | Draft privacy page |
| `assets/style.css` | Colours, fonts and layout |
| `assets/main.js` | Phone menu, service tabs and proposal form |
| `assets/*.svg` | Illustrations and icon |
| `assets/instrument-sans.woff2` | The font (SIL Open Font License, see `assets/OFL.txt`) |

## Before launch

- [ ] Replace every `[placeholder]` in `index.html` and `privacy.html` (search for `[`)
- [ ] Set `data-whatsapp` and `data-email` on the form in `index.html`
- [ ] Add both photos, about 400 by 480 pixels, as described in the People section
- [ ] Only list services and certificates you really have
- [ ] Check the privacy page against the Mauritius Data Protection Act
- [ ] Remove the `noindex` line from both pages so Google can list the site

## Put it online

In the repository on GitHub, open Settings, then Pages. Choose "Deploy from a branch", then `main` and `/ (root)`.
