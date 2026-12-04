# Project Flow — How to Actually Work With This Site

Practical, task-oriented workflows. For *why* things are built this way,
see `architecture.md` and `design.md`. For *what's happened so far*, see
`phases.md`.

## 1. Local Development Setup (XAMPP)

1. Install XAMPP (bundles Apache + PHP — no separate PHP install needed).
2. Copy the project folder into `C:\xampp\htdocs\shangri-la` (or your
   platform's equivalent `htdocs`).
3. Start **Apache** from the XAMPP Control Panel (MySQL is not needed —
   this project has no database).
4. Open the site via `http://localhost/shangri-la/index.php`, or set up a
   named vhost (e.g. `shangri-la.local`) if you prefer a cleaner URL —
   either works identically.
5. **Do not** open any `.php` file by double-clicking it in File
   Explorer — PHP only executes when served through Apache
   (`http://...`), never via a `file://` path. This is the single most
   common source of confusing errors in this project (see
   `phases.md` Phase 3).

## 2. Editing Site Content (non-technical / day-to-day)

This is the intended path for the site owner — no code editing required.

```
1. Go to /admin/admin.html
2. Enter the admin password
3. Pick a panel from the sidebar (Hero & Stats, Packages, Team, etc.)
4. Edit fields directly — text updates live in the form
5. Click "Save" → writes straight to data/content.json
6. Refresh the public site to see changes — no rebuild, no deploy step
```

For images/video: either paste a **direct file URL** (must end in
`.jpg`/`.png`/`.mp4`/etc — a page you'd browse to, like a Pexels listing
page, will not work) or use "Upload from computer" to upload a file
directly into `/uploads`.

## 3. Editing Site Structure / Layout (developer)

For anything the admin panel doesn't expose (new sections, nav changes,
layout/CSS tweaks):

1. Identify which page(s) are affected — check `pages/` for the specific
   page, or `index.php` for the homepage, plus `partials/header.php` /
   `partials/footer.php` if it's nav/footer-wide.
2. Check the matching `css/<page>.css` and `js/<page>.js` — styling and
   dynamic rendering are split per page, plus shared rules in
   `css/base.css` and `js/common.js`.
3. **If changing navigation:** update *both* `.navlinks` (desktop) and
   `.mobile-navlinks` (mobile) blocks in `partials/header.php` — these
   are deliberately kept in sync manually, not shared via a loop, so it's
   easy to update one and forget the other.
4. **If changing content structure** (e.g. adding a new field to
   packages): update three places together — the shape in
   `data/content.json`, the admin panel form in `admin/admin.html`
   (render + save logic), and the public-facing render code in the
   relevant `.js` file.
5. Test by hard-refreshing the actual page (not just the admin panel) —
   admin.html and the public site are two completely separate consumers
   of the same `content.json`.

## 4. Debugging Checklist

When something breaks, check in this order (fastest/most common first):

| Symptom | Likely cause | Check |
|---|---|---|
| Blank page / raw PHP code shown | Opened via `file://`, or Apache not running | URL bar must say `http://` or `https://`; XAMPP Control Panel → Apache should be green |
| Admin "Save" fails silently or shows JSON error | PHP fatal error being returned as HTML | Browser DevTools → Network tab → click the failed request → read the raw Response, not the generic error toast |
| Uploaded video/image doesn't work once pasted as a URL | Pasted a **page** URL instead of a **direct file** URL | The URL must end in the actual file extension (`.mp4`, `.jpg`, etc.) |
| Upload from computer fails with a JSON parse error | `php.ini` limits too low, `uploads/` folder missing/not writable, or a missing optional PHP extension | Check `upload_max_filesize`/`post_max_size` in `php.ini`; confirm `/uploads` exists and is writable; see Phase 3 in `phases.md` for the `fileinfo` extension issue already fixed in code |
| Nav item doesn't highlight as active | `$activeNav` on that page doesn't match the `data-*`/class key `navClass()` expects in `header.php` | Check the page's top `<?php $activeNav = '...';` line matches the corresponding nav link's key |
| Content edited in admin panel doesn't show on the site | Editing the wrong record, or a stale browser cache | Confirm `data/content.json`'s file-modified timestamp actually changed; hard-refresh (Ctrl+Shift+R) the public page |

## 5. Deployment Flow

There is currently **no CI/CD or automated deploy** — deployment is
manual file transfer:

```
1. Zip the project folder (excluding local-only cruft, e.g. .DS_Store)
2. Upload to the host:
   - Preferred: FTP client (e.g. FileZilla) into the host's htdocs/public_html
   - Avoid: browser-based file managers for bulk uploads — several free
     hosts' web file managers are unreliable for this (see phases.md §8)
3. Confirm the host's PHP version supports the code (PHP 7.4+ is safe;
   no PHP 8-only syntax is used)
4. Re-test the admin panel and any upload functionality on the live
   host — behavior can differ from local XAMPP (see §6 below)
5. Point DNS / domain at the host once verified (if using a custom domain)
```

**There is no staging environment** — "local XAMPP" effectively serves
that role today. Be cautious about testing destructive admin panel
actions (delete package, remove team member, etc.) directly on a live
production `content.json` without a recent copy of `content.backup.json`
on hand.

## 6. Local vs. Live Hosting — Behavior Differences to Expect

| Behavior | Local (XAMPP) | Free hosting (typical) | Real/paid hosting (typical) |
|---|---|---|---|
| PHP execution | Works once served via Apache | Works out of the box | Works out of the box |
| `mail()` (if re-added — see Phase 7) | Usually silently fails, no mail server configured | Often blocked or spam-flagged | Usually works, still check spam initially |
| Upload size limits | Whatever you set in your own `php.ini` | Often capped ~10MB regardless of app config | Usually generous, host-dependent |
| SSL / HTTPS | Not by default | Often included free | Usually included or cheap add-on |
| Uptime/reliability | Depends on your machine staying on | Lower priority tier, occasional slowness | Generally solid |

## 7. Content Backup Practice (manual, for now)

Before any large admin-panel editing session, or before deploying:

```
cp data/content.json data/content.backup.json
```

There's no automated versioning — `content.backup.json` is only ever as
current as the last time someone manually copied it. If restoring from
backup, copy it back over `content.json` directly (same key structure,
no migration needed since both are just plain JSON with identical shape).
