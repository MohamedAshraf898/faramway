# Faramawy Portfolio

A static site. No backend, no build step.

- **See it:** open `index.html` in a browser.
- **Change words, links, email and WhatsApp numbers:** edit `js/content.js`.
- **Choose which pictures and clips a project shows, and in what order:** `MEDIA` in `js/content.js`.
- **Films:** `FILMS` in `js/content.js` holds the pictures that roll and each film's Vimeo number. Titles and lines are in `CONTENT.films`, in the same order.
- **Add a picture:** put `name.jpg` (about 1600px wide) in `img/` and add its width divided by height to `js/sizes.js`. Covers and thumbnails also need `name-s.jpg` (about 720px wide).
- **Change colours and type:** the top of `css/site.css`.
- **Change the logo mark:** `glyph` and `outline` at the top of `js/pages.js`.
- **Put it online:** upload this whole folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages).

The Raml Tram page plays `video/tram-film.mp4`, chapter one with sound. That file is not in this folder, so put it in `video/` under that exact name. Until then the page plays the short silent reel in its place.

Films play inside the page once the site is on its own address. The contact form opens the visitor's own mail app with the message filled in; nothing is sent from the site itself.

Fonts: Anton, Inter Tight and Barlow Condensed (SIL Open Font License, texts in `fonts/`). Motion: GSAP and Lenis, in `vendor/`.
