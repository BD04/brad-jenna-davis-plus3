# Brad & Jenna Davis+3 — Website

A premium, single-page static website for the singing family group **Brad & Jenna Davis+3**.
Plain HTML, CSS and JavaScript — no build step. It deploys straight to GitHub Pages.

Live preview: [bd04.github.io/brad-jenna-davis-plus3](https://bd04.github.io/brad-jenna-davis-plus3/) · repo: [github.com/BD04/brad-jenna-davis-plus3](https://github.com/BD04/brad-jenna-davis-plus3)

```
davis-plus3-site/
├── index.html          ← all page content (text, sections, placeholders)
├── css/styles.css      ← styling (colors, fonts, layout, animations)
├── js/main.js          ← sticky nav, mobile menu, scroll reveals, Hold On pop-up, demo forms
├── images/             ← placeholder images + favicon (swap these for real photos)
└── README.md
```

## Design

- **Palette:** deep charcoal / black backgrounds with warm gold and cream accents.
- **Type:** *Cormorant Garamond* (elegant serif for the name and headings) + *Jost* (clean sans for navigation, labels and buttons), loaded from Google Fonts.
- **Feel:** full-screen cinematic hero with a large serif name lockup ("Brad & Jenna" over a tracked-out "DAVIS+3"), gold-outlined buttons, thin gold line-and-diamond ornaments, subtle scroll-reveal animations, and a sticky navigation bar that turns solid with a blur once you scroll.
- **Sections:** Hero → Featured single (*Hold On*) → Music Video → About the Family (5 member cards) → Music / Listen → Tour & Events → Gallery → Booking / Contact → Newsletter → Footer.
- Responsive and mobile-first, with a full-screen mobile menu. Respects "reduce motion" settings, has a skip link, visible focus states and labelled form fields.

## Preview locally

Open `index.html` in a browser, or run a tiny local server from this folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Swapping in the real photos

Every photo slot uses a **fixed file name**. To swap one, save the new photo with the **same file name** in `images/` and overwrite the placeholder. Nothing else needs to change.
Then delete the small "Photo coming soon" label that sits on top of that slot in `index.html`.

| Slot | File | Recommended size / shape |
|---|---|---|
| Hero background | `images/hero.jpg` | Landscape, ~2400×1350 or larger (keep the middle area fairly calm so the name reads well) |
| Hero background video (optional) | `images/hero.mp4` | Wide, 10–20 seconds, muted-friendly (see below) |
| Hold On cover art | `images/hold-on-cover.jpg` | Square 1:1, ~1400×1400 |
| Music video poster | `images/video-poster.jpg` | 16:9, ~1920×1080 |
| About – family photo | `images/about.jpg` | Portrait 4:5, ~1400×1750 |
| Member cards (5) | `images/member-1.jpg` … `images/member-5.jpg` | Portrait 4:5, ~1000×1250 |
| Gallery (6) | `images/gallery-1.jpg` … `images/gallery-6.jpg` | Portrait 4:5, ~1400×1750 |
| Release / album art (2) | `images/album-1.jpg`, `images/album-2.jpg` | Square 1:1, ~1000×1000 |
| Newsletter background | `images/newsletter-bg.jpg` | Wide landscape, ~2200×1000 |
| Browser tab icon | `images/favicon.svg` | Optional: replace with a logo |

**Placeholder labels are HTML, not part of the image.** Look in `index.html` for:

- `<span class="ph-label">Photo coming soon</span>` — on the about photo, member cards, album art and gallery.
- `<span class="ph-badge ph-badge-hero">Placeholder image · replace <code>images/hero.jpg</code></span>` — bottom-right of the hero.

Delete those elements once the real photos are in.

Tip: export photos as JPG at ~80% quality and keep each one under ~500 KB so the site stays fast.

## Featured single — Hold On

A featured-release section sits just below the hero, with a large square cover, a gold “New Single” label, the title **Hold On**, a release-date placeholder, and Listen buttons for Spotify, Apple Music, YouTube and Amazon Music.

1. **Cover art:** overwrite `images/hold-on-cover.jpg` with the real square artwork, then delete the `<span class="ph-label">Cover art coming soon</span>` in that figure.
2. **Listen links:** in the `#hold-on` section of `index.html`, find the four buttons (each has an HTML comment above it). Paste the real URL into `href="#"`, then remove `data-placeholder` and `aria-disabled="true"` from that button.
3. **Release date:** replace `[Release date coming soon]` with the real date when you have one.
4. **“Coming soon” / “Out now” badge:** the section defaults to *Coming soon*. When the single is out, add the class `is-out-now` to `<section class="section featured-section" id="hold-on" …>` so it becomes `<section class="section featured-section is-out-now" id="hold-on" …>`. That one class is the single switch for both the featured section badge and the landing pop-up status line — no other edits needed.

The hero also has a small “New single: Hold On” pill that jumps to this section, and “Hold On” is in the main and footer navigation.

### Landing pop-up

A “Hold On” pop-up appears about 1.25 seconds after someone lands on the site: cover art, a “New Single” label, the title, a Coming Soon / Out Now line, the four listen buttons, and a “Learn more” link that closes the pop-up and scrolls to the featured section.

- It shows **once per browser session** (`sessionStorage` key `davisPlus3.holdOnPopup.seen`), so refreshing in the same tab will not bring it back. A new tab or a new browser session will.
- **Turn it off** when you no longer want the pop-up (for example after the release push is over): in `index.html`, find `<div class="single-popup" id="holdOnPopup" data-enabled="true" …>` and change `data-enabled="true"` to `data-enabled="false"`. Leave it `true` to keep the pop-up on.
- Close it with the X, a click on the dimmed backdrop, or the Escape key. It locks page scroll while open and moves keyboard focus into the dialog.
- **Listen links** in the pop-up are separate from the ones in the `#hold-on` section. When you paste real Spotify / Apple Music / YouTube / Amazon Music URLs, update both sets (each button has an HTML comment above it). Then remove `data-placeholder` and `aria-disabled="true"` from those buttons.
- The pop-up uses the same cover file, `images/hold-on-cover.jpg`.

## Adding a hero background video

The hero uses the still `images/hero.jpg` until a clip is ready. To add a muted, looping background video:

1. Save a short, wide clip (about 10–20 seconds, no big cuts or on-screen titles needed) as `images/hero.mp4`.
2. In `index.html`, inside `.hero-media`, uncomment the `<video muted autoplay loop playsinline poster="images/hero.jpg" …>` block (the comment shows the exact markup).
3. Keep `images/hero.jpg` in place — it is the poster and the fallback. On phones (≤1023px) and for visitors who prefer reduced motion, the still photo is shown and the video is paused so the page stays light on data.

To go back to a still-only hero later, comment the `<video>` out again.

## Adding the music video

In `index.html`, find the comment `VIDEO EMBED SLOT` inside `<div class="video-frame" id="videoSlot">`.
Replace the whole `<div class="video-poster"> … </div>` block with an embed, for example YouTube:

```html
<iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
        title="Brad &amp; Jenna Davis+3 — music video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen loading="lazy"></iframe>
```

(Use the privacy-enhanced `youtube-nocookie.com` domain, or the embed code Vimeo gives you.)

## Adding Spotify / Apple Music players

Find `id="spotifySlot"` and `id="appleSlot"`. In each one, replace the `<div class="embed-body"> … </div>` with the iframe from
Spotify (Share → Embed) or Apple Music (Share → Embed). The release cards below them have "Listen Now" buttons that currently go nowhere (`href="#"`, marked `data-placeholder`). Point them to the release's link and remove `data-placeholder` and `aria-disabled="true"`.

## Adding tour dates

The Tour section shows "Tour dates coming soon". A hidden example row is in `index.html` right below it (inside an HTML comment).
Uncomment `<ul class="tour-list">…</ul>`, then duplicate the `<li class="tour-row">` for each date and fill in the date, venue, city and ticket link.

## Connecting the booking and newsletter forms

Both forms are **front-end only**. They check that required fields are filled in, but nothing is sent anywhere yet.
To receive submissions, use a form service such as **Formspree** (or Basin, Getform, Netlify Forms if hosting there):

1. Create a form at the service and copy its endpoint URL (e.g. `https://formspree.io/f/xxxxxxx`).
2. In `index.html`, on `<form … id="bookingForm" action="#" method="post" novalidate data-demo-form>`, set `action` to that URL, and **remove the `data-demo-form` attribute** so the browser submits normally.
3. Do the same for the newsletter `<form class="form newsletter-form" …>` (use a separate form/list if you like).
4. Delete the note under the booking button (`.form-note`).

## Social links

The social icons in the header, mobile menu and footer are placeholders (`href="#"`, `data-placeholder`, `aria-disabled="true"`).
Set each `href` to the real profile URL and remove `data-placeholder` and `aria-disabled="true"`. Then remove the "Social links coming soon" text in the footer.

## Placeholder text to replace

Search `index.html` for `[` to find every placeholder:

- `[Tagline coming soon]` (hero)
- `[Release date coming soon]` (Hold On featured section)
- `[Bio coming soon]`, `[More about the family coming soon …]` (about)
- `[Name]` for family members 3, 4 and 5 (member cards)
- `[Spotify player embed coming soon]`, `[Apple Music player embed coming soon]`, `[Release title coming soon]`
- `Tour dates coming soon`
- `[Booking information coming soon …]`, `[Booking email coming soon]`, `[Phone coming soon]`, `[Management contact coming soon]`
- `[Newsletter description coming soon]`
- Page `<meta name="description">` and `og:description` in `<head>`

## Deploy to GitHub Pages

1. Create a new repository on GitHub (e.g. `davis-plus3-site`).
2. From this folder, push the site:
   ```bash
   git remote add origin https://github.com/<your-username>/davis-plus3-site.git
   git branch -M main   # (only needed if your branch is named master)
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment**. Set **Source** to *Deploy from a branch*, **Branch** to `main`, folder `/ (root)`, then **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/davis-plus3-site/`.
5. **Custom domain (optional):** add it under Settings → Pages → Custom domain, and point your domain's DNS to GitHub Pages as GitHub's docs describe.

All links are relative, so the site works both at a project URL (`/davis-plus3-site/`) and on a custom domain.
