# 📘 Content Editing Guide

Every word, number, color, and list on this site is driven by **one file**:
[`content.js`](./content.js). Edit it, save, hard-refresh the browser
(`Cmd+Shift+R` on macOS, `Ctrl+Shift+R` on Windows/Linux) — done.

This guide walks through every section with real code snippets so you can
confidently add, remove, or rename anything without touching HTML, CSS, or JS.

---

## 🧠 Golden rules (apply to every section)

1. **One file to rule them all** → `rayyan-mofiz/content.js`.
2. **No quotes needed on keys** (`name:` not `"name":`), trailing commas are
   fine, `// comments` are fine.
3. **To hide a whole section**, set its value to `null` or `[]`. Example:
   `awards: []` renders no award slides.
4. **To add a new item** to any list, copy-paste an existing `{ ... }` block
   (including the trailing comma) and change the values.
5. **To remove an item**, delete its `{ ... },` block.
6. **After editing**, save and hard-refresh. On `file://`, a normal refresh
   often shows a stale version.
7. **Validate before shipping** — from inside `rayyan-mofiz/`:
   ```bash
   node --check content.js
   ```
   Silent exit = valid. Any error points to the exact line.

---

## 1. 🪪 Browser tab — `site:` (lines 12–15)

```js
site: {
  title:   "Rayyan Mofiz — Cloud, DevOps & Security",
  favicon: "assets/img/favicon.svg",
}
```

| Field | What it does |
|---|---|
| `title`   | Browser tab text and search-result title |
| `favicon` | Little icon in the tab. Drop a new SVG/PNG in `assets/img/` and point this at it |

---

## 2. 👤 Hero — `profile:` (lines 18–25)

```js
profile: {
  name:      "Rayyan Mofiz",
  role:      "Cloud Platform & DevOps Engineer · Kubernetes · AI Engineering",
  tagline:   "I design secure, automated multi-cloud platforms…",
  location:  "Bangalore, IN",
  avatar:    "assets/img/avatar.svg",
  resumeUrl: "assets/Rayyan-Mofiz-Resume.pdf",
}
```

| Field | What it does |
|---|---|
| `name`      | Giant gradient headline |
| `role`      | One-line title under your name. Use `·` as a separator |
| `tagline`   | Your 1–2 sentence pitch (hero right column) |
| `location`  | Appears next to the 📍 pin |
| `avatar`    | Your profile picture. Replace `assets/img/avatar.svg` with your own image (same filename) or change this path |
| `resumeUrl` | Points at your résumé PDF. Overwrite `assets/Rayyan-Mofiz-Resume.pdf` and no code change is needed |

---

## 3. 📊 Impact strip — `impact:` (lines 29–35)

```js
impact: [
  { metric: "40+",  label: "Workloads migrated to K8s" },
  { metric: "60%",  label: "Faster MTTR with SLOs + runbooks" },
  { metric: "7",    label: "Active cloud, AI & K8s certifications" },
]
```

- Each entry = one tile in the credibility bar below the hero.
- Keep `metric` short (`"40+"`, `"60%"`, `"$2M"`) so it fits on one line.
- The strip auto-fits any number of entries (min 150 px per cell).

---

## 4. 🏷️ Hero expertise pills — `expertise:` (lines 39–46)

```js
expertise: [
  { label: "Azure",       initials: "AZ",  color: "#0078D4" },
  { label: "Kubernetes",  initials: "K8s", color: "#326CE5" },
  { label: "AI / LLM",    initials: "AI",  color: "#8B5CF6" },
]
```

| Field | What it does |
|---|---|
| `label`    | Text shown on the pill |
| `initials` | 2–3 chars shown in the colored badge on the left |
| `color`    | Brand hex color for the badge + hover ring |

**Brand color cheat-sheet**: Azure `#0078D4`, AWS `#FF9900`, K8s `#326CE5`,
GCP `#4285F4`, Terraform `#7B42BC`, Docker `#2496ED`.

---

## 5. 📝 About — `about:` (lines 49–53)

```js
about: [
  "First paragraph…",
  "Second paragraph…",
  "Third paragraph…",
]
```

Each string becomes one `<p>`. Add as many paragraphs as you want.

---

## 6. 🛠️ Skills — `skills:` (lines 61–94)

```js
skills: [
  { group: "CI / CD", icon: "CI", color: "#2563EB",
    items: ["Azure DevOps YAML Pipelines", "Jenkins", "GitHub Actions"] },

  { group: "Container Orchestration", icon: "K8s", color: "#326CE5",
    items: ["Kubernetes", "AKS", "Helm", "Istio"] },
]
```

Each object = **one card** in the Skills grid.

| Field | What it does |
|---|---|
| `group` | Card title |
| `icon`  | 2–3 chars in a colored chip next to the group name |
| `color` | Drives chip color, top stripe, item-chip tint |
| `items` | List of skills shown as chips inside the card |

- **Add a new card** → copy a whole `{ group: …, items: […] }` block.
- **Add a skill to an existing card** → append a string to its `items: [...]`.

---


## 7. 🎓 Certifications — `certifications:` (lines 98–106)

```js
certifications: [
  { name: "Azure Solutions Architect Expert", issuer: "Microsoft",           code: "AZ-305",  url: "#" },
  { name: "AWS Solutions Architect – Associate", issuer: "Amazon Web Services", code: "SAA-C03", url: "#" },
  { name: "Claude Certified Associate – Foundations", issuer: "Anthropic",   code: "CCA-F",   url: "#" },
]
```

| Field | What it does |
|---|---|
| `name`   | Certification title |
| `issuer` | **Must match a known issuer** to get a colored badge: `"Microsoft"`, `"Amazon Web Services"`, `"Anthropic"`. Any other string gets a neutral gray badge |
| `code`   | Exam code shown as a monospace chip (`AZ-305`, `SAA-C03`) |
| `url`    | Credly / Microsoft Learn / AWS verification link — change `"#"` to make the card clickable |

> ⚠️ When you add/remove certs, update the number in the **Impact strip**
> (e.g. `"7 Active cloud, AI & K8s certifications"`).

---

## 8. 🚀 Projects — `projectCategories:` (lines 122–718)

The biggest section. Projects are **grouped into 4 categories**, each
rendered as its own labeled grid:

| # | Category | Line |
|---|---|---|
| 1 | Cloud Foundations & Governance        | 125 |
| 2 | Cloud & Platform Migrations           | 263 |
| 3 | Kubernetes & Platform Engineering     | 406 |
| 4 | AI & Automation                       | 610 |

### Overall shape

```js
projectCategories: [
  { title: "Cloud Foundations & Governance",
    lead:  "Secure, well-architected cloud baselines…",
    color: "#0078D4",
    projects: [
      { /* project 1 */ },
      { /* project 2 */ },
    ]
  },
  // … next category
]
```

### Each project object

```js
{
  name: "Azure Landing Zone & WAF",
  icon: "AZ", color: "#0078D4", link: "#",
  problem: "Teams were provisioning subscriptions by hand…",
  architecture: `<svg …>…</svg>`,                      // inline SVG diagram
  terminal: [                                          // OPTIONAL
    { cmd: "kubectl get pods", out: ["pod1 Running"] },
  ],
  impact: [
    { label: "Sub provisioning", value: "Days → 15 min" },
  ],
  stack: ["Terraform", "Entra ID", "Azure DevOps"],
}
```

| Field | What it does |
|---|---|
| `name`           | Card title |
| `icon` + `color` | Brand badge + top stripe + impact accents + SVG `currentColor` |
| `link`           | "View details" link — keep `"#"` if you don't have an external repo/writeup |
| `problem`        | The "why this mattered" paragraph at the top |
| `architecture`   | **Inline SVG string** for the diagram. If you're not comfortable with SVG, copy an existing project's SVG and tweak the labels/positions |
| `terminal`       | **OPTIONAL** — list of `{ cmd, out }` steps. Delete the whole `terminal:` line to hide the block |
| `impact`         | 2–4 metric rows at the bottom. Keep each `value` short |
| `stack`          | Chips at the very bottom. Use names from your Skills section for consistency |

### Add a new project
Copy any existing `{ name: …, … }` block **inside a category's `projects: [...]` array** and change the values.

### Add a whole new category
Copy any `{ title, lead, color, projects }` block. Set `projects: []` to
hide a category temporarily without deleting its content.

---

## 9. 💼 Work experience — `experience:` (lines 721–736)

```js
experience: [
  { company: "Current Company",
    role:    "Senior Cloud, DevOps & AI Platform Engineer",
    period:  "2023 — Present",
    highlights: [
      "Led migration of 40+ workloads to AKS/EKS…",
      "Shipped an internal LLM agent platform…",
    ]
  },
  // older jobs below (newest first)
]
```

| Field | What it does |
|---|---|
| `company` / `role` / `period` | Timeline entry header |
| `highlights`                  | Bullet points inside the entry |

**Order matters — newest job first.**

---


## 10. 🏆 Awards & Recognition (carousel) — `awards:` (lines 743–773)

```js
awards: [
  { title: "Engineer of the Year",
    issuer: "Current Company",
    year:   "2024",
    color:  "#F59E0B",
    description: "Recognized across engineering for shipping…",
    quote:       "Rayyan rebuilt our delivery pipeline end-to-end…",   // OPTIONAL
    quoteBy:     "Priya Sharma",                                       // OPTIONAL
    quoteRole:   "Director of Engineering",                            // OPTIONAL
  },
]
```

| Field | What it does |
|---|---|
| `title` / `issuer` / `year` | Award header |
| `color`                     | Accent stripe + badge tint on that slide |
| `description`               | Main paragraph on the card |
| `quote` + `quoteBy` + `quoteRole` | **Optional** cited endorsement blockquote (the reason the award was given). Omit all three and the blockquote just doesn't render |

- Needs **at least 2 awards** for the infinite carousel loop to look right.
- The carousel auto-cycles every ~5 seconds.

---

## 11. 📬 Contact — `contact:` (lines 776–782)

```js
contact: {
  email: "raynmfz@gmail.com",
  socials: [
    { label: "LinkedIn", url: "https://linkedin.com/in/rayyan-mofiz" },
    { label: "Email",    url: "mailto:raynmfz@gmail.com" },
  ],
}
```

| Field | What it does |
|---|---|
| `email`   | Shown as a `mailto:` link in the Contact section |
| `socials` | Each entry becomes a button — copy a line to add GitHub, Twitter/X, Medium, Stack Overflow, personal blog, etc. |

---

## ⚡ Quick cheat-sheet

| I want to… | Edit this | Example |
|---|---|---|
| Change name / role / tagline    | `profile:` (line 18) | `name: "New Name"` |
| Replace my photo                | drop file into `assets/img/avatar.svg` | — |
| Replace my résumé               | drop file into `assets/Rayyan-Mofiz-Resume.pdf` | — |
| Add a credibility number        | `impact:` (line 29) | `{ metric: "5+", label: "Years in SRE" }` |
| Add a skill to a card           | `skills[].items` (line 61) | Append a string to `items: [...]` |
| Add a new skill card            | `skills:` (line 61) | Copy a whole `{ group, items }` block |
| Add a certification             | `certifications:` (line 98) | Copy a line, change `name` / `code` |
| Add a new project               | `projectCategories[N].projects:` | Copy a project `{ ... }` block |
| Add a new project category      | `projectCategories:` (line 122) | Copy a `{ title, lead, color, projects }` block |
| Add a job                       | `experience:` (line 721) | Copy an entry; keep newest first |
| Add an award                    | `awards:` (line 743) | Copy an entry; `quote*` fields are optional |
| Add a social link               | `contact.socials` (line 778) | `{ label: "GitHub", url: "https://github.com/..." }` |
| Hide an entire section          | Set it to `[]` or `null` | `awards: []` |

---

## 🧪 Safety net — test before you ship

```bash
cd rayyan-mofiz
node --check content.js
```

Silent exit = valid. Any error points to the exact line.

If the page loads blank or shows an error banner after a change, open the
browser DevTools (`F12` → Console tab) — you'll see the exact syntax error,
usually a missing comma or an unmatched quote.

---

## ⚠️ Things that need code (not `content.js`)

These require touching `index.html`, `assets/css/styles.css`, or
`assets/js/main.js`. Ask for help if you want them:

- **A new section entirely** (e.g. "Blog posts", "Talks & Conferences") —
  needs a new block in `index.html` + a template + possibly CSS.
- **A new issuer badge color** (e.g. Google Cloud, HashiCorp) — one line in
  `assets/css/styles.css`.
- **Changing the hero layout** (avatar right instead of left, removing the
  "Available for opportunities" pill, etc.).
- **New color themes** or additional dark/light variants.
- **Hand-authoring a new architecture SVG** for a project — just describe
  the boxes and arrows you want and it can be generated for you.

---

## 📂 Folder reference

```
rayyan-mofiz/
├── README.md                          ← what/how-to-open/deploy overview
├── CONTENT_GUIDE.md                   ← 👈 this file
├── content.js                         ← 👈 EDIT THIS to update your site
├── index.html                         ← page structure (rarely needs changes)
└── assets/
    ├── Rayyan-Mofiz-Resume.pdf        ← replace with your real résumé
    ├── css/styles.css                 ← colors, fonts, spacing
    ├── js/main.js                     ← renderer (don't need to edit)
    └── img/
        ├── avatar.svg                 ← replace with your photo
        └── favicon.svg                ← browser tab icon
```
