# Portfolio

A static site split into small files. No build step and no dependencies to install.
Open `index.html` in a browser to preview it locally.

## File layout

- `index.html` — page shell plus ordered stylesheet and script tags

- `css/` — styles split by concern; `index.html` defines the required link order, and `overrides.css` must load last. `css/loader.css` holds the preloader styles.
- **`js/profile.js`** — your details, About statement/intro/skills/roles (About bio + Experience roles), and Work projects/case studies; this is where you normally edit content
- `js/helpers.js` — internal helpers, Contact option lists/draft message formatter, and safe defaults
- `js/templates.js` — markup plus static UI copy for the nav, shared labels, About, Experience, Work, Lab, Contact and Card; edit only if changing interface wording
- `js/vendor/morphdom.js` — vendored DOM diffing library; do not edit
- `js/runtime.js` — template engine, render loop, event delegation and mount; do not edit
- `js/component.js` — component lifecycle and view-model logic, plus a few dynamic control labels; do not edit for profile content
- `js/main.js` — entry point; do not edit
- `js/loader.js` — preloader progress and exit sequence; do not edit for content

Load order is explicit in `index.html`; keep the stylesheet and script tags in their current order.

## Edit `js/profile.js` for your content

Open `js/profile.js` and edit the `window.PROFILE` object. Your personal details and the About/Work content live there.

### Your details

Top-level keys:

- `name`, `role`, `email`, `availability`
- `liUrl` / `liHandle` (LinkedIn) and `ghUrl` / `ghHandle` (GitHub)
- `phone`
- `photo`, `photoPos`, `tint`, `tintStrength`

### Site content

Everything else is under `content`:

- `content.about` — the statement, intro, `skills` list, and `roles` list
  - The statement, intro and skills render on the **About** view.
  - The roles list renders on the separate **Experience** view, sorted newest to oldest by the end of `period` (`Now`/`Present` counts as today).
- `content.work` — the `projects` list and per-project case-study content
  - Projects are sorted newest to oldest automatically by the end date in `timeline` (falling back to `year`), so their order in `profile.js` does not matter.
  - Each project has an optional `myRole` — the role you played in that project, not your job title. It is shown as **My role** in the case study and hidden when blank, `-`, or a placeholder. The old `role` key is still accepted as a fallback.
  - Project `tools` render as bubbles in the case study. You can provide an array (`["React", "Vite"]`) or a comma-separated string (`"React, Vite"`).
  - Project images are optional: `mainImage` (single path/URL) and `detailImages` (array of paths/URLs). Leave them out or empty and the image areas are hidden.
  - Each project has an optional `github` URL (aliases: `repo`, `repoUrl`, `githubUrl`). When set, a GitHub icon link appears next to the `Project <title>` heading when that project's case study is opened; the Work list and preview stay icon-free.
  - Job titles live in `content.about.roles[].title` and render in the **Experience** view as **Job title**.

To add a project or role, copy an existing object in the `projects` or `roles` array and edit the values. Missing fields fall back to safe empty values so partial updates do not break the page. Keep the JavaScript valid — a missing comma, quote, or bracket in `profile.js` will stop the file from loading.

## Where the interface copy lives

Static interface wording was moved out of `js/profile.js` and back to its original internal files: nav/shared labels, About/Experience headings and labels, Work, Lab, Contact and Card copy are in `js/templates.js`; dynamic control labels (sound, notifications, copy/copied, flip/show front, email subject prefix) are in `js/component.js`; Contact option lists and the draft-message sentence are in `js/helpers.js`.

The Experience list heading is static copy in `js/templates.js` (currently `[A line about your path so far.]`). Update that text there if you want to change or replace it. The Work case label **My role** and the Experience case label **Job title** are also static copy in `js/templates.js`; keep those labels out of `js/profile.js`.

## Your photo

1. Put your photo next to `index.html` (for example `photo.jpg`).
2. In `js/profile.js` set `photo: 'photo.jpg'`.
   The same photo appears on the About page and on the card, cropped to the frame and tinted blue.
   Leave `photo: ''` to show the template silhouette.
   Set `tint: false` to show the photo in its natural colours.
   `tintStrength` controls how much blue is applied: `0` is neutral, `0.25` is subtle, and `1` matches the original strong tint (also the default if omitted).
   `photoPos: '50% 20%'` moves the crop (horizontal, vertical). Lower the second number to show more of the top.
   Photos with a plain light background work best with the tint.

## Host on GitHub Pages

1. Create a repository and upload the whole folder (`index.html`, `css/`, `js/`, and your photo) to its root.
2. Settings > Pages > "Deploy from a branch" > `main` and `/ (root)`.
3. The site is live at `https://ravijaanthony.github.io/portfolio/`.` 

Projects and experience entries still use [BRACKET] placeholders in `js/profile.js`. Replace those when you have the content.
