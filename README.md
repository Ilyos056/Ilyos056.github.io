# Ilyosjon Lutfiyev — Portfolio

Personal portfolio of **Ilyosjon Lutfiyev**, a fullstack developer from Tashkent.
A minimal, typography-first single page built with plain HTML, CSS and vanilla JS — no frameworks, no build step.

## Features
- Selected work with screenshots of live client sites
- Trilingual UI (UZ / EN / RU), choice remembered per visitor
- Light / dark theme (follows the system, can be toggled)
- Responsive down to 320px, respects `prefers-reduced-motion`
- Printable CV page (`cv.html`)

## Structure
```
index.html      main page
cv.html         printable CV
css/style.css   all styles (design tokens at the top)
js/main.js      i18n dictionary, theme, mobile menu, scroll reveal
img/            profile photo and project screenshots (img/work)
sw.js           removes the service worker left by the old PWA version
```

## Local development
Any static file server works, for example:
```
python -m http.server 8000
```
Then open http://localhost:8000

## Deployment
Static files only — copy the repository contents to any web server (nginx, Apache, Caddy) document root.

## Contact
- Telegram: https://t.me/ilhomjonovich_723
- GitHub: https://github.com/Ilyos056
- LinkedIn: https://www.linkedin.com/in/ilyos-lutfiyev-394741350/
