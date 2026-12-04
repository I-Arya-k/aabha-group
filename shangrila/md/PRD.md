# Product Requirements Document — Shangri-La Globe Travels Website

## 1. Purpose

A marketing and lead-generation website for **Shangri-La Globe Travels**, a
Kathmandu-based travel agency (part of the wider Shangri-La Group). The site
exists to:

- Present the company as credible, established, and trustworthy to
  prospective travelers
- Showcase tour packages (domestic and international) and drive enquiries
- Give the non-technical business owner a way to update site content
  (text, images, packages, team members, etc.) without touching code

## 2. Audience

| Audience | Needs |
|---|---|
| Prospective travelers (visitors) | Browse tours, see credibility signals (years of experience, traveler count), find contact details, submit an enquiry |
| Existing/returning customers | Find contact info, check services, view gallery of past trips |
| Site owner / staff (non-technical) | Edit homepage text, stats, packages, team bios, gallery images, hero video — all without editing code |

## 3. Core Features

### 3.1 Public-facing site
- **Home** — hero (image or video background), trust badges, stat counters
  (years of expertise, destinations, travelers, satisfaction), "Why Travel
  With Us" section, process/how-it-works, featured packages, testimonials,
  CTA section
- **Tours** — flat navigation (no dropdown) split into:
  - **Tours** — all tours overview
  - **Inbound** — domestic tours (within Nepal)
  - **Outbound** — international tours
  - **Special** — special packages
- **Gallery** — photo gallery, with a per-place detail view
  (`gallery-place.php`)
- **About Us / Message From Chairman** — company background, chairman's
  message (linked from the footer's Company column only, not the main nav)
- **Services** — services offered (also footer-only navigation)
- **Team** — staff bios (also footer-only navigation)
- **Contact** — contact details + enquiry form (currently front-end only;
  see §6 Non-Goals)

### 3.2 Admin panel (`/admin/admin.html`)
A single-page, password-gated content editor that lets the owner update:
- Hero headline, lead text, background video URL/upload
- Highlight badges and stat counters
- "Why Travel With Us" feature cards
- Tour packages (add/edit/remove, images, pricing, itinerary points)
- Team members, testimonials, gallery images
- Services, chairman message, footer/contact details, site logo
- Saves directly to `data/content.json` via `admin/save.php`
- Uploads images/video via `admin/upload.php` into `/uploads`

## 4. Content Model

All editable site content lives in **`data/content.json`**, a single JSON
document keyed by section (`hero`, `stats`, `about`, `packages`, `team`,
`testimonials`, `contact`, `footer`, `site`, `why`, `process`, `cta`,
`chairman`, `services`, `gallery`, `toursPages`, `highlightStrip`,
`aboutFeatures`). Pages either:
- Read it **server-side** via `partials/data.php`'s `sc()` helper (used for
  things that must be correct before JS loads, e.g. nav links, footer,
  logo), or
- Fetch/render it **client-side** via each page's own `<page>.js` (used for
  repeating card content like packages, team, gallery)

## 5. Navigation Requirements (current, post-revision)

- **Top nav (desktop + mobile):** Home · Tours · Inbound · Outbound ·
  Special · Gallery — flat, no dropdowns — plus a **"Plan Your Trip"**
  button (links to Contact)
- **Footer "Company" column:** About Us, Message From Chairman, Services,
  Our Team, Contact — these pages are intentionally **not** in the top nav
- **Footer "Explore" column:** Gallery

## 6. Non-Goals / Explicitly Removed

- **No standalone Destinations page.** Previously existed
  (`pages/destinations.php`, "Nepal's Most Breathtaking Places") — removed
  entirely per product decision, including its nav links and admin panel
  section. The **stat counter** labeled "50+ Destinations" is unrelated
  content and was intentionally kept.
- **No backend email delivery for the enquiry form.** A `mail()`-based
  endpoint (`send-enquiry.php`) was built, tested, and then deliberately
  **removed** — local (XAMPP) mail delivery proved unreliable/confusing to
  test, and it was decided not worth the complexity for now. The contact
  form is intentionally front-end-only: submitting shows a "Sent — thank
  you!" message but does **not** send an email or store the enquiry
  anywhere. **This is a known, accepted gap** — re-adding real email
  delivery (via SMTP/PHPMailer, recommended over PHP's `mail()`) is a
  likely future task once the site is on real hosting.
- **No user accounts / customer logins.** Single shared admin password,
  not per-user authentication.
- **No payment processing.** "VISA / Mastercard / PayPal / Skrill" footer
  badges are trust signals only, not integrated payment methods.

## 7. Known Constraints

- Admin panel auth is a single hardcoded password
  (`admin/save.php`/`admin.html`) — a soft barrier, not real security.
  Anyone with view-source access to `admin.html` can see the password.
- Image/video uploads depend on PHP's `fileinfo` extension being present
  *or* fall back to extension/MIME sniffing — see `admin/upload.php`. Size
  limits: 5MB images, 25MB video (enforced in-app), but the server's own
  `php.ini` (`upload_max_filesize`, `post_max_size`) must also allow it.
- Designed and tested primarily against local **XAMPP**. Some behavior
  (mail, uploads) differs on free hosting tiers — see `phases.md` for
  hosting notes.

## 8. Success Criteria

- Owner can update homepage stats, packages, and team without a developer
- A visitor can find tour info and reach a contact point within 2 clicks
  from any page
- Site loads with a full-bleed hero visual (image or video) with no visual
  "dead zones" between sections
