# Portfolio

A zero-dependency, single-page portfolio. Plain **HTML + CSS + a tiny JavaScript renderer**.

## 👉 How to maintain it

**There is only one file you ever need to edit: `content.js`.**

> 📘 **For a full section-by-section walkthrough** — every field, what it does,
> and copy-pasteable code snippets for adding projects, skills, certs,
> awards, jobs, etc. — read **[`CONTENT_GUIDE.md`](./CONTENT_GUIDE.md)**.

Open `content.js` in any text editor (VS Code, Notepad, TextEdit…), change the
values — your name, projects, skills, etc. — save the file, and refresh the
browser. That's it.

Why `content.js` is easy to edit:

- Keys don't need quotes (`name:` instead of `"name":`).
- Trailing commas are fine.
- You can leave `// comments` to remind yourself what things mean.

Example — adding a new project is just adding a block to the `projects` list:

```js
{
  name:        "My New App",
  description: "What it does, in one sentence.",
  tags:        ["Tag1", "Tag2"],
  link:        "https://github.com/me/my-new-app",
},
```

## Folder layout

```
rayyan-mofiz/
├── README.md                   ← this file (what / open / deploy)
├── CONTENT_GUIDE.md            ← 📘 full section-by-section editing manual
├── content.js                  ← 👈 EDIT THIS to update your site
├── index.html                  ← page structure (rarely needs changes)
└── assets/
    ├── Rayyan-Mofiz-Resume.pdf ← replace with your real résumé
    ├── css/styles.css          ← colors, fonts, spacing (CSS variables at top)
    ├── js/main.js              ← renderer (don't need to edit)
    └── img/
        ├── avatar.svg          ← replace with your photo (.svg/.png/.jpg)
        └── favicon.svg         ← browser tab icon
```

## How to view it in your browser — secure options

### ✅ Option 1 — Just double-click `index.html`  (recommended, fully offline)

Finder → open `rayyan-mofiz/` → **double-click `index.html`**.
The browser opens it from `file://` on your own disk. **Nothing is served on
the network.** No ports are opened. No one on your Wi‑Fi can reach anything.
As secure as viewing a saved PDF.

### ✅ Option 2 — Local-only web server (loopback)

Use this if you want a cleaner URL or hot-reload workflow. The
`--bind 127.0.0.1` flag means **only your own machine** can connect — devices
on your Wi‑Fi cannot.

```bash
cd rayyan-mofiz
python3 -m http.server 8000 --bind 127.0.0.1
# open http://127.0.0.1:8000
# stop it when done:  Ctrl+C
```

### ✅ Option 3 — VS Code "Live Preview" extension

Install Microsoft's **Live Preview** (`ms-vscode.live-server`), right-click
`index.html` → "Show Preview". Binds to `127.0.0.1` only by default and
auto-reloads on save.

### ❌ Avoid

- `python3 -m http.server 8000` **without** `--bind 127.0.0.1` — that listens
  on `0.0.0.0` and exposes the site to your whole local network.

## Common edits (all in `content.js`)

| What you want to change        | Where in `content.js`         |
|--------------------------------|-------------------------------|
| Your name / role / tagline     | `profile`                     |
| About paragraphs               | `about` (array of strings)    |
| Skills groups                  | `skills`                      |
| Projects                       | `projects`                    |
| Work history                   | `experience`                  |
| Email / social links           | `contact`                     |
| Browser tab title / favicon    | `site`                        |

For colors, fonts, and spacing, edit the CSS variables at the top of
`assets/css/styles.css` (`:root` for light mode, `[data-theme="dark"]` for
dark mode). For your profile photo, replace `assets/img/avatar.svg` with your
own file (any image format works).

## Something broke?

If the page loads but is blank or shows an error banner, you almost certainly
have a syntax error in `content.js` — most often a missing comma or an
unmatched quote. Open your browser's DevTools (F12 → Console tab) and the
error message will point to the exact line.

## Deploy (when you're ready to put it online, not on your laptop)

Any static host works — none of these keep anything running on your machine:

- **GitHub Pages** — push to a repo, enable Pages. Free, HTTPS by default.
- **Netlify / Vercel / Cloudflare Pages** — drag-and-drop the folder. Free tier, HTTPS, custom domain.
- **S3 + CloudFront** / **Nginx** / **Caddy** — upload the folder as-is.

No build step. No `node_modules`. Just files.
