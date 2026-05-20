# Buckenham 4x4 — Website

A modern, mobile-first website for Buckenham 4x4 (Ballito, KZN) with an
interactive **"Build Your 79"** vehicle configurator at its core.

Built as a plain static site — **HTML, CSS and vanilla JavaScript**. No build
step, no framework, no dependencies to install. Open it or upload it anywhere.

## Pages

| File | Page |
|------|------|
| `index.html` | Home |
| `services.html` | The 6 service divisions |
| `builder.html` | **Build Your 79** — interactive configurator |
| `gallery.html` | Builds / portfolio (with lightbox) |
| `about.html` | Company story & team |
| `contact.html` | Contact details, form & map |

## View it locally

Just open `index.html` in a browser. For everything to work perfectly
(fonts, the configurator's PNG export), serve it over a local web server:

```bash
cd buckenham-4x4-website
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

```
buckenham-4x4-website/
  *.html              The 6 pages
  css/styles.css      Complete design system + all page styles
  js/main.js          Shared: mobile nav, scroll-reveal, lightbox, contact form
  js/builder.js       The "Build Your 79" configurator engine
  data/builder.js     >>> EDIT PRICES & OPTIONS HERE <<<
  assets/             Images and favicon
  _shared.html        Reference snippet (header/footer) — not a live page
```

## How to update things

### Change configurator prices, options or text
Everything the configurator offers lives in **`data/builder.js`**. It is
heavily commented. Each option has a `priceMin` and `priceMax` (a Rand range).
To change a price, edit those numbers. To add an option, copy an existing
`{ ... }` block inside a module's `options` array. `default: true` marks the
option pre-selected when the page loads. No other file needs to change.

### Change the WhatsApp number or email
Edit `BUILDER_BRAND` at the top of `data/builder.js` (configurator enquiries)
and the `wa.me` / `tel:` / `mailto:` links in `_shared.html`'s footer pattern
(reflected in each page footer).

### Swap in real Buckenham photos
Replace the files in `assets/` (and `assets/builds/`) with real photos, keeping
the **same filenames** — see the asset list in `_shared.html`. Current images
are free-licence stock placeholders (Unsplash / Pexels).

### Edit page text
Open the relevant `.html` file and edit the copy directly.

## How the "Build Your 79" configurator works

- Customer picks options across 10 modules (base vehicle, suspension, wheels,
  protection, electrical, etc.).
- A **live spec sheet** updates instantly with a costed estimate range.
- **Download Spec Sheet** saves a PNG of the spec sheet (via `html2canvas`).
- **Print / PDF** uses the browser print dialog (print styles included).
- **Send to Buckenham** opens WhatsApp with the full build pre-filled; an
  **Email Enquiry** option does the same via email.

## Deploying

It is a static site — upload the whole `buckenham-4x4-website/` folder to any
host: Netlify (drag-and-drop), Vercel, GitHub Pages, cPanel/FTP, or the
existing `buckenham4x4.co.za` hosting. No server-side code required.

### Before going live
- Replace stock images with real Buckenham photos.
- Confirm all prices in `data/builder.js` with the workshop.
- Swap the Google Maps embed in `contact.html` for the verified business
  location pin.
- Optionally connect the contact form to a real form service (it currently
  hands off to WhatsApp).
