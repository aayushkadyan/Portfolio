# Aayush Kadyan — Portfolio

A single-page developer portfolio. Plain HTML/CSS/JS — no framework, no build step.

## Folder structure

```
portfolio/
├── index.html          → all page content and structure
├── css/
│   └── style.css       → all styling (dark theme, layout, responsive rules)
├── js/
│   └── script.js       → nav highlighting, mobile menu, scroll-reveal animations
├── assets/
│   ├── favicon.svg      → browser tab icon
│   └── resume.pdf       → ⚠️ NOT INCLUDED — add your actual resume here with this exact filename
└── README.md
```

## Before you publish this

Search the project for these placeholders and replace them with your real details:

| Placeholder | Where | Replace with |
|---|---|---|
| `your.email@example.com` | `index.html` (2 spots) | Your real email |
| `your-username` | `index.html` (4 spots — GitHub/LinkedIn links) | Your actual usernames |
| `href="#"` next to "Live demo" | `index.html` (2 project cards) | Real deploy URLs, or delete the link if the app isn't hosted |
| `assets/resume.pdf` | — | Drop your actual resume PDF into `assets/` with this exact filename |

Quick way to find them all:
```bash
grep -rn "your-username\|your.email@example.com" index.html
```

## Running it locally

No build step needed — but opening `index.html` directly in a browser will block the CSS/JS due to `file://` restrictions in some browsers. Serve it locally instead:

```bash
# Python (most systems have this)
python3 -m http.server 8000

# or, if you have Node
npx serve .
```

Then open `http://localhost:8000`.

## Deploying

**GitHub Pages** (free, easiest for a portfolio)
1. Push this folder to a GitHub repo (e.g. `your-username.github.io` for a root domain, or any repo name for a project page)
2. Repo → Settings → Pages → set source to your main branch, root folder
3. Live in a minute or two at `https://your-username.github.io`

**Netlify / Vercel** (also free)
- Drag and drop this folder onto [netlify.com/drop](https://app.netlify.com/drop), or
- Connect the GitHub repo on either platform for auto-deploys on every push

## Customizing

- **Colors / fonts**: all defined as CSS variables at the top of `css/style.css` under `:root` — change `--accent`, `--accent-warm`, `--bg`, etc. and the whole site updates
- **Content**: edit directly in `index.html` — sections are clearly commented (`<!-- HERO -->`, `<!-- WORK -->`, etc.)
- **Adding a project**: copy one `.project` block in the Work section and edit the text/links
