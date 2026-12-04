# Phases — Project History & Roadmap

This tracks what's been built, in what order, and what's still open. Useful
for onboarding anyone new to the project, and as a running decision log so
"why did we do it this way" doesn't get lost.

## Phase 1 — Hero Background Video Feature

**Goal:** Let the homepage hero play a looping background video instead of
a static photo carousel.

- Built `hero.videoUrl` support in `js/home.js` (video-first, falls back
  gracefully) and a matching admin panel field
- Added MP4/WEBM support to `admin/upload.php` (25MB limit vs. 5MB for
  images)
- **Decision:** did not auto-fetch stock video footage — left clip
  selection to the site owner, since "the right 10 seconds of Nepal" is a
  creative call, not something to guess at
- Later **simplified to video-only**: removed the old photo carousel
  entirely (admin toggle, carousel image list, `backgroundImage` /
  `carouselEnabled` / `carouselImages` fields) per explicit request — one
  hero mechanism, not two
- Later **removed the enable/disable checkbox entirely** — video is now
  always shown whenever a `videoUrl` is set, no toggle state to manage

## Phase 2 — Sourcing & Fixing the Hero Video

**Problem encountered:** pasted Pexels **page** URLs
(`pexels.com/video/...`) into the Video URL field — these don't work,
since a `<video>` tag needs a **direct file link** ending in `.mp4`/
`.webm`, not a page you'd browse to. Fixed by finding and using the actual
direct file URLs (`videos.pexels.com/video-files/...`).

**Lesson carried forward:** any future "paste a video URL" guidance must
explicitly flag this distinction — it's the single most common way this
feature breaks.

## Phase 3 — Local Upload Pipeline Debugging (XAMPP)

A multi-step debugging chain, in the order issues actually surfaced:

1. **"Unexpected token '<'... needs PHP hosting"** — root cause: the
   admin panel was being opened via `file://` (double-clicking
   `admin.html`) rather than through a running PHP server. PHP never
   executes when opened as a local file.
2. Moved to XAMPP + Apache vhost (`shangri-la.local`) — this fixed the
   `file://` issue but the *same error persisted*, narrowing the cause
   further.
3. Checked `upload_max_filesize` / `post_max_size` in `php.ini` — both
   were already generous (40MB), ruling out size limits.
4. **Actual root cause found:** `admin/upload.php` called
   `finfo_open()`/`finfo_file()` (the `fileinfo` PHP extension) with no
   fallback. On this XAMPP install, that extension wasn't enabled, so
   PHP threw a fatal error, and Apache returned an HTML error page —
   which the frontend then failed to `JSON.parse()`, producing the
   confusing `"<"` error.
5. **Fix (code-level, not config-level):** rewrote `upload.php` to
   validate files by **extension**, using `fileinfo` only as an
   *optional* extra check when available, never a hard dependency. This
   was chosen deliberately over "just enable the extension in php.ini,"
   since it also protects against the exact same failure occurring again
   on a different server with different defaults (e.g. a future host).

**Lesson carried forward:** prefer making code resilient to missing
optional PHP extensions over requiring specific server configuration,
whenever reasonably possible — it removes an entire class of
environment-specific bugs.

## Phase 4 — Navigation Restructure

Several rounds of simplification, each a deliberate scope reduction:

1. Removed **About** dropdown (About Us, Message From Chairman),
   **Services**, and **Team** from the top nav — consolidated all four
   into the footer's **Company** column instead (previously split across
   "Company" and "Explore"). The pages themselves were kept; only their
   nav placement changed.
2. Replaced the plain **Contact** nav link with a styled **"Plan Your
   Trip"** button (reusing an already-defined `.nav-cta` style that had
   been in the CSS but unused).
3. Replaced the **Tours dropdown** with four flat top-level items:
   **Tours** (all tours) · **Inbound** (domestic) · **Outbound**
   (international) · **Special** (special packages). Each tour page's
   `$activeNav` was updated to match so the correct nav item highlights.

**Net result:** zero dropdown menus left in the nav at all — full nav is
now: `Home · Tours · Inbound · Outbound · Special · Gallery` + "Plan Your
Trip" button.

## Phase 5 — Destinations Page Removal

Removed the standalone **"Nepal's Most Breathtaking Places"** page
(`pages/destinations.php`) entirely: the page, its JS/CSS, its nav link
(desktop + mobile), its footer link, its homepage CTA button, and its
entire admin panel section (list, add/remove, image upload wiring). The
`destinations` array was also removed from `content.json`.

**Explicitly kept:** the "50+ Destinations" **stat counter** on the
homepage — this is unrelated content (just a number+label) that happens
to share a word with the removed page, not the same feature.

## Phase 6 — Hero Layout Iteration

A tight feedback loop, screenshot → fix → screenshot again:

1. Discovered the hero was `92vh` (not full screen) with a background
   fade that went to near-solid-white starting at just 40% down the
   section — combined, this made the image look like it "ran out"
   partway down, well before the viewport ended.
2. Fixed: hero set to `100vh`/`100dvh`; fade gradient pushed back so the
   image/video stays visible until right at the very bottom edge (~100%).
3. Moved the **stat band** (30+ Years / 50+ Destinations / 10,000+
   Happy Travelers / 99% Satisfaction) out of the hero and into "Why
   Travel With Us" — then, in a later round, **moved it back into the
   hero** (below the highlight badges) per a follow-up decision, this
   time as a smaller variant.
4. Removed the **"Explore Tours"** button from the hero entirely (CTA
   duty now belongs to the navbar's "Plan Your Trip" button instead).
   Shrunk the headline font size (`clamp(38px,6.2vw,74px)` →
   `clamp(32px,5.2vw,60px)`).
5. Hero section height increased further to `112vh` to show more image.
6. Hero content block's vertical position tuned iteratively via
   `margin-top` on `.hero-inner` (6vh → 14vh → 8vh) — going back and
   forth to balance "not glued to the top" against "stat band must fully
   fit in the first viewport."
7. Hero stat band restyled twice: first shrunk and given a dark
   glass look to match the highlight badges above it, then **reverted
   to the original opaque white card** look per explicit preference,
   with larger number/label text than the original (padding tightened
   to compensate so the box didn't grow taller).

**Lesson carried forward:** hero layout changes are highly
screenshot-dependent (viewport height, browser chrome, and OS taskbar all
affect what's "cut off") — expect iteration, and prefer relative units
(`vh`, `clamp()`) over fixed pixels so future tuning stays easy.

## Phase 7 — Contact Form Email Delivery (built, then reverted)

- Built `pages/send-enquiry.php` (PHP `mail()`-based), wired the contact
  form to submit via `fetch` instead of faking success client-side,
  pulled/then hardcoded the recipient address
- **Reverted entirely** at the site owner's request — local `mail()`
  testing on XAMPP was confusing (mail() doesn't work locally without
  extra mail-server setup) and deemed "chaos" for now. The form was
  restored to its original front-end-only behavior (shows "Sent — thank
  you!" but sends nothing).
- **This is a deliberate, known gap** — not an oversight. See
  `PRD.md` §6 Non-Goals.

## Phase 8 — Hosting Research (no code changes)

Explored free hosting options (InfinityFree, ByetHost, AwardSpace,
FreeHosting.net) and local tunneling (ngrok) as a stopgap for
sharing/testing without deploying anywhere. Key findings, kept here so
they don't need re-researching:

- **000webhost's free tier shut down in October 2024** — don't recommend
  it if it comes up in outside searches.
- Free hosts' browser-based file managers (InfinityFree's especially) are
  known to be unreliable for bulk uploads — **FTP via FileZilla** is the
  reliable path, and this applies across free hosts generally, not just
  InfinityFree.
- Free hosts commonly cap uploads around 10MB regardless of what the
  app's own code/`php.ini` allows — relevant given this project's 25MB
  video upload feature. Workaround: paste direct video URLs instead of
  uploading the file.
- `mail()` is frequently blocked or spam-flagged on free hosts — if/when
  email delivery is re-added (Phase 7's reversal), budget for SMTP via
  PHPMailer rather than relying on `mail()`, especially on free/shared
  hosting.

## Open Items / Likely Next Phases

- [ ] **Re-add enquiry email delivery**, this time via SMTP (PHPMailer +
      a real email account login) rather than `mail()`, once a hosting
      decision is made — avoids the exact confusion that caused Phase 7's
      revert.
- [ ] **Pick and commit to a host** — free tier for now, or move straight
      to low-cost paid hosting if this is the real production site (see
      `PRD.md` §1, `projectflow.md` §5 for trade-offs already discussed).
- [ ] **Admin panel authentication** — currently a single hardcoded
      password; fine for now, but worth revisiting if more than one
      person will edit content, or if the admin URL becomes discoverable.
- [ ] **Automated `content.json` backups** — currently manual
      (`content.backup.json`); consider timestamped backups on every save
      from `admin/save.php`.
