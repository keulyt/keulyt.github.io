# Platform Edge Solutions

Website of Platform Edge Solutions, a brand operated by Yemele Group LLC.
Live at https://platformedgesolutions.com/

Static HTML, CSS and JavaScript on GitHub Pages. No framework, no build step.

## Page order

1. New Year message (seasonal)
2. Opening and certifications
3. Results
4. Services
5. From commit to production, with air-gapped platforms
6. Work
7. Experience and education
8. Contact

## Files

| File | Purpose |
|------|---------|
| `index.html` | All page content |
| `styles.css` | All styling. Colours are the variables in `:root` |
| `app.js` | Mobile menu, contact form, footer year |
| `assets/` | Portrait, icon, link preview image, font |
| `CNAME` | Custom domain. Do not delete |

The earlier `skills.json`, `projects.json` and `testimonials.json` are no longer used. Their content is in `index.html`.

## Edit content

Everything is in `index.html`, under a comment for each section.

- **Result:** edit an `<li>` under `RESULTS`.
- **Service:** edit an `<article>` under `SERVICES`.
- **Project:** copy an `<li>` in a group under `WORK`.
- **Role:** copy a dated `<li>` under `EXPERIENCE`.
- **New Year message:** shows from December 26 to January 31 and sets the year itself.

Keep copy short: one line per item, facts and outcomes only.

## Services

- **Contact form:** EmailJS. The IDs in `app.js` are public identifiers, not passwords.
- **Live chat:** Tawk.to, loaded at the end of `index.html`.

Never commit passwords, private keys or access tokens. This repository is public.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.
