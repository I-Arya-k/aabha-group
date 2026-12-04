# Architecture — Shangri-La Globe Travels Website

## 1. Stack

- **Backend:** PHP (procedural, no framework) — used for server-side
  templating/includes and two small JSON-writing/file-writing endpoints.
  No database; no Composer dependencies.
- **Frontend:** Vanilla HTML/CSS/JS — no build step, no bundler, no
  frontend framework. One `.js` file per page, plus a shared `common.js`.
- **Data storage:** A single JSON file, `data/content.json`, holds all
  editable content. Media files (uploaded images/video) live under
  `/uploads` as plain files.
- **Server requirement:** Any PHP-capable host (Apache/XAMPP locally, or
  standard shared/cPanel hosting). No Node, no database server, no
  external services required to run.

## 2. Directory Structure

```
/
├── index.php                 # Homepage
├── admin/
│   ├── admin.html             # Single-page content editor (password gated)
│   ├── save.php                # Writes admin.html's edits to data/content.json
│   └── upload.php              # Handles image/video uploads into /uploads
├── pages/                      # One .php file per non-home page
│   ├── about-us.php
│   ├── contact.php
│   ├── gallery.php
│   ├── gallery-place.php       # Per-place gallery detail view
│   ├── message-from-chairman.php
│   ├── services.php
│   ├── team.php
│   ├── tours.php                # All tours
│   ├── tours-domestic.php       # "Inbound" in nav
│   ├── tours-international.php  # "Outbound" in nav
│   └── tours-special.php        # "Special" in nav
├── partials/
│   ├── data.php                # Loads content.json, exposes sc()/sc_e() helpers
│   ├── header.php              # <head>, topbar, nav (desktop + mobile), hero-adjacent markup
│   └── footer.php              # Footer columns + social + payment badges
├── css/                         # One stylesheet per page/section + base.css (shared)
├── js/                          # One script per page + common.js (shared, e.g. footer/contact rendering)
├── data/
│   ├── content.json            # LIVE content — read by every page
│   └── content.backup.json     # Manual backup copy, not read by any code path
└── uploads/                     # User-uploaded images/video (created by upload.php)
```

## 3. Rendering Model — Two Layers

Content is rendered through **two different mechanisms** depending on
what it is, which is important to understand before editing anything:

### 3.1 Server-side (PHP, via `partials/data.php`)
Used where content must be correct on first paint (no flash of empty
content while JS loads) — primarily **navigation, footer, logo, and
page `<title>`/meta tags**.

```php
<?php $activeNav = 'inbound'; include '../partials/header.php'; ?>
```

`header.php`/`footer.php` call `sc('path.to.value', $default)` to pull
values out of `content.json`. `$activeNav` (set before including
`header.php`) controls which top-nav item gets the active/highlighted
style via `navClass()`.

### 3.2 Client-side (JS, fetch + render)
Used for repeating/dynamic content — hero text, stat counters, package
cards, team bios, testimonials, gallery items, "Why" cards, etc. Each
page's own JS file (e.g. `js/home.js`) fetches `data/content.json` and
injects HTML into placeholder elements (e.g. `#stat-row`,
`#highlight-strip`, `.why-grid[data-source="content"]`).

**Implication:** an element's ID (e.g. `#stat-row`) is the real anchor,
not its position in the DOM — this is *why* the stat band could be moved
from the hero into the "Why" section and back again purely by cutting the
`<div id="stat-row">` markup to a new location: the JS that populates it
doesn't care where in the page that div lives.

## 4. Admin Panel Flow

```
admin.html (password prompt)
     │
     │  loads data/content.json directly (fetch), populates every form field
     ▼
[owner edits fields in the browser]
     │
     │  clicking "Save" → POST { password, data } → admin/save.php
     ▼
save.php validates password, writes JSON straight over data/content.json
     │
     ▼
Public site immediately reflects changes (no cache, no rebuild step)
```

Image/video fields also support **"Upload from computer"**, which POSTs
the file to `admin/upload.php`. That endpoint:
1. Reads the file extension (`.jpg`, `.png`, `.webp`, `.gif`, `.mp4`,
   `.webm`)
2. Cross-checks it against PHP's `fileinfo` extension *if available*,
   otherwise trusts the browser-supplied MIME type — this was
   deliberately made **not** hard-depend on `fileinfo` being enabled,
   since it isn't always on by default (see `phases.md` for the incident
   this fixed)
3. Enforces size limits (5MB images / 25MB video) — separately from, and
   in addition to, whatever `php.ini`'s `upload_max_filesize`/
   `post_max_size` allow
4. Saves the file into `/uploads` with a generated filename, returns its
   public path as JSON

## 5. Hero Background (Image/Video) System

`js/home.js` reads `hero.videoUrl` from `content.json`:
- If a **direct** video file URL is set (must end in `.mp4`/`.webm` — a
  page URL like a Pexels listing page will **not** work, only a direct
  file link), it injects a `<video autoplay muted loop>` into `#hero-bg`
- The video plays behind the hero text, `object-fit: cover`, absolutely
  positioned to fill whatever height `.hero` computes to
- A CSS gradient overlay (`.hero-bg::after`) darkens the top for text
  legibility and fades to white near the very bottom edge, blending into
  the next section

## 6. Known Architectural Trade-offs

- **No database.** Fine for a low-write, single-editor content site;
  would need to change if multi-user editing or content history/audit
  trail becomes a requirement.
- **No authentication system.** `admin/save.php` checks one hardcoded
  password string. Anyone who can read `admin.html`'s source can read the
  password. Acceptable only because the admin URL isn't publicized and
  the content being protected is low-stakes (marketing copy, not
  customer/financial data).
- **Content.json is the single point of failure for the whole site.** A
  malformed save (e.g. hand-edited JSON with a syntax error) would break
  every page that reads it. `content.backup.json` exists as a manual
  restore point but nothing automates backups on every save.
- **No CDN/caching layer.** Static assets and the hero video are served
  directly by the PHP host; large hero videos should stay small
  (~10–20s, compressed) since there's no caching in front of them.
