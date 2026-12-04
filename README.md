# Brad & Jenna Davis+3 — Website

A premium, single-page static website for the singing family group **Brad & Jenna Davis+3**.
Plain HTML, CSS and JavaScript — no build step. It deploys straight to GitHub Pages.

```
davis-plus3-site/
├── index.html          ← all page content (text, sections, placeholders)
├── css/styles.css      ← styling (colors, fonts, layout, animations)
├── js/main.js          ← sticky nav, mobile menu, scroll reveals, demo forms
├── images/             ← placeholder images + favicon (swap these for real photos)
└── README.md
```

## Design

- **Palette:** deep charcoal / black backgrounds with warm gold and cream accents.
- **Type:** *Cormorant Garamond* (elegant serif for the name and headings) + *Jost* (clean sans for navigation, labels and buttons), loaded from Google Fonts.
- **Feel:** full-screen cinematic hero with a large serif name lockup ("Brad & Jenna" over a tracked-out "DAVIS+3"), gold-outlined buttons, thin gold line-and-diamond ornaments, subtle scroll-reveal animations, and a sticky navigation bar that turns solid with a blur once you scroll.
- **Sections:** Hero → Music Video → About the Family (5 member cards) → Music / Listen → Tour & Events → Gallery → Booking / Contact → Newsletter → Footer.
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
