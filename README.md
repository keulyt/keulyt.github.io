# Platform Edge Solutions

Website of Platform Edge Solutions, a brand operated by Yemele Group LLC.
Live at https://platformedgesolutions.com/

Static HTML, CSS and JavaScript on GitHub Pages. No framework, no build step.

## Page order

1. New Year message (seasonal)
2. Opening and certifications
3. Results
4. Services
5. Air-gapped platforms
6. Work
7. Experience and education
8. Contact

## Files

| File | Purpose |
|------|---------|
| `index.html` | All page content |
| `privacy.html`, `terms.html` | Legal pages. Update them if the form, chat or hosting changes |
| `styles.css` | All styling. Colours are the variables in `:root` |
| `app.js` | Mobile menu, New Year fireworks, contact form, footer year |
| `assets/` | Portrait, icon, link preview image, font |
| `CNAME` | Custom domain. Do not delete |

The earlier `skills.json`, `projects.json` and `testimonials.json` are no longer used. Their content is in `index.html`.

## Edit content

Everything is in `index.html`, under a comment for each section.

- **Result:** edit an `<li>` under `RESULTS`.
- **Service:** edit an `<article>` under `SERVICES`.
- **Project:** copy an `<li>` under `WORK`.
- **Role:** copy a dated `<li>` under `EXPERIENCE`. Older roles go in the shorter `earlier` list.
- **New Year message:** shows from December 26 to January 31 and sets the year itself. It scrolls with fireworks, has a pause button, and stays still for visitors who turn animations off.

Keep copy short: one line per item, facts and outcomes only.

## Services

- **Contact form:** EmailJS. The IDs in `app.js` are public identifiers, not passwords. The library is `assets/emailjs.min.js` (4.4.1). If sending fails, the page shows a code: 4xx or 5xx comes from EmailJS, 0 means the request was blocked.
- **Live chat:** Tawk.to, loaded at the end of `index.html`.

Never commit passwords, private keys or access tokens. This repository is public.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.
