# DJ Preciosa — djpreciosa.com

Artist site for **DJ Preciosa** (Jessica “Jay” Trevino).

Live site: **https://djpreciosa.com** (repo: [mrolam/djpreciosa](https://github.com/mrolam/djpreciosa)). Domain is registered on Porkbun (account mitch@megabrownbox.com).

EPK / press kit: [`assets/DJ-Preciosa-EPK.pdf`](assets/DJ-Preciosa-EPK.pdf) — linked from the nav, footer, Contact page, and Download EPK buttons.

## Local preview

```bash
cd /workspace/djpreciosa-site
python3 -m http.server 8080
```

Open http://127.0.0.1:8080/index.html?enter — the `?enter` flag skips the first-visit email overlay.

## Pages

| Tab | File |
|-----|------|
| About | `index.html` — hero, Latest Mix, bio, Preciosa Night, photo strip |
| Why Book | `why-book.html` |
| Venues | `venues.html` — gigs rendered from `data.js` |
| Photos | `photos.html` |
| Contact | `contact.html` — FormSubmit → mitch@rolams.com |
| EPK | `assets/DJ-Preciosa-EPK.pdf` — also in the nav and footer |

There is no store page (no merch to show).

## Updating content

Edit **`data.js`** to add gigs, swap photo paths, or change mix links. Photo slots:

| Slot | File now | Role |
|------|----------|------|
| `hero` | `assets/photos/hero.jpg` | Tall cropped hero from `assets/ig/01.jpg` (pinned reel cover, 972×1724). Reel UI was cropped out. **A clean higher-res original would improve this.** Not full-bleed. |
| `about-portrait` | `assets/photos/about.jpg` | About / Why Book portrait (EPK ig-1) |
| `contact-portrait` | `assets/photos/gallery-02.jpg` | Contact page (EPK ig-3) |
| `mix-social-proof` | `assets/photos/bolo-01.jpg` | Next to Latest Mix — Jay with BOLO, high-res, **not** the hero |
| `bolo-02`–`bolo-05` | `assets/photos/bolo-0N.jpg` | Small strip under Latest Mix. Low-res video stills — keep small. Higher-res originals would help. |
| `crowd-02`, `crowd-03` | packed floor; Avalon atmosphere | Gallery. Avalon shot does not show Jay and is not listed as a booking credit. |
| EPK gallery | `gallery-01` … `gallery-05` | Pride, booth, and decks shots from the EPK |
| Unused | `assets/ig/bolo-06.jpg` | Unidentified person — do not use |

## Latest Mix

SoundCloud opening set for BOLO at the Hollywood Palladium:

- Canonical: https://soundcloud.com/info-preciosanight/bolo-x-preciosa-set
- Short link Jay shared: https://on.soundcloud.com/QroB556Fr2xeDjsB8 (currently 302s to her SoundCloud profile; the opening-set track on that profile is the URL above)
- Credit line (from her IG caption): *Opened for BOLO at the sold-out Hollywood Palladium (Nov 2026)*

Vol. 1–3 are listed under the player as earlier mixes.

## Instagram

Use **@dj.preciosa** (with the dot): https://www.instagram.com/dj.preciosa/

Party: https://www.instagram.com/preciosanight/  
Tickets: https://www.preciosanight.com/tix

## Content rules

- Booking always routes to **mitch@rolams.com** / Rolam Management.
- Do not mention a spouse or ex-spouse anywhere.
- Only verified credits from the EPK, her public pages, or her IG. No invented gigs, quotes, or stats.


## Fun extras

- **Already booked dates** on the homepage (`#dates`), placed just under the hero, also linked from the nav on every page (Dates sits after About). Edit `bookedDates` in `data.js` (`date` as `YYYY-MM-DD`, optional `detail` only when Jay named a venue or note). The list sorts by date and drops a date once that day has ended in America/Los_Angeles. If none remain, the section stays and says the calendar is open.
- **Next Gig countdown** on the homepage (`#next-gig`). It reads `upcomingGigs` in `data.js` and uses the soonest `start` still in the future (ISO 8601 with timezone). When that date passes, it rolls to the next entry. If none are upcoming, it shows “Next Preciosa Night — Dates dropping soon” and still links to https://www.preciosanight.com/tix. Paste a new object into `upcomingGigs` when a date is announced (there’s an example in the comment above that array).
- **Confetti** in pink, gold and orange (papel-picado flags plus diamonds) fires on Book / booking CTAs. Vanilla JS, no libraries. Honors `prefers-reduced-motion`. Clicks still go through to `contact.html` or `mailto:`.

## Go-live notes

1. Create a public GitHub repo (for example `mrolam/djpreciosa`).
2. Copy the site files to the repo root. Omit `screenshots/` from the public repo if you prefer.
3. Keep the `CNAME` file (`djpreciosa.com`) and `.nojekyll`.
4. In the repo: Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
5. In **Porkbun** DNS for `djpreciosa.com`, point the apex to GitHub Pages:
   - **A** records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - **AAAA** records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - **CNAME** for `www` → `<github-username>.github.io`
   - Remove any Porkbun parking / default records that conflict.
6. In GitHub Pages settings, add custom domain `djpreciosa.com` and enable HTTPS. Wait for the certificate (can take up to an hour).
7. The first FormSubmit booking (and fan-signup) email may require Mitch to confirm the FormSubmit link sent to mitch@rolams.com.
8. After go-live, the contact form `_next` URL (`https://djpreciosa.com/contact.html?sent=1`) will work as written.

