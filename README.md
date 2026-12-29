# Positivus Landing Page

Static single-page marketing website built with plain HTML, CSS, and a small progressive-enhancement script (no dependencies, no build tools).

## Project Structure

```text
.
├── index.html                  # Main page markup
├── css/
│   └── style.css               # All styles, including responsive media queries
├── js/
│   └── script.js               # Testimonial slider arrows, keyboard and swipe support
├── assets/
│   └── images/
│       ├── logo.png
│       ├── logo-footer.png
│       ├── hero-illustration.png
│       ├── cta-illustration.png
│       ├── heading-services.png       # Unused (kept from original design)
│       ├── heading-case-studies.png   # Unused (kept from original design)
│       ├── brands/             # brand-1.png ... brand-6.png
│       ├── services/           # service-1.png ... service-6.png
│       ├── team/               # team-1.png ... team-6.png
│       └── icons/              # linkedin.svg, social-1.png ... social-3.png
└── README.md
```

## Run Locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
