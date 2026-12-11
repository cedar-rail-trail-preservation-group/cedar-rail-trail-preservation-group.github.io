# Cedar Rail Trail Preservation Group — Website

Static website for the Cedar Rail Trail Preservation Group, preserving the historic rail trail from the Morden mine to Boat Harbour — including the last 1 km from Holden Lake at risk from subdivision development.

Local only — do NOT publish, do NOT enable GitHub Pages, do NOT push to GitHub. Open the files locally to preview.

## Pages

- `index.html` — Main page: 4 boxes (Stories, Photos, Volunteer, Our Goal), Contact button at the bottom
- `stories.html` — Audio player, Transcript, small scrollable story sidebar (placeholder stories for now)
- `photos.html` — Grid of the 15 real gallery photos/maps with their real descriptions
- `volunteer.html` — Ornate gold December calendar (job/time/town at a glance, click for details + "Volunteer for this"), Volunteers Needed For list, donate section, sign-up form
- `our-goal.html` — The group's Our Goal text, Letter to the Ministry of Transport button, video section for the Cedar Rail AI video (coming soon)
- `contact.html` — Email Us (Cedar.rtp.info@gmail.com) and Facebook Page
- `admin.html` — Private admin page (login not connected yet): volunteer sign-ups, mass email, analytics dashboard preview
- `style.css`, `app.js` — Design system and site behaviour

## Photos

The 15 photos/maps on the Photos page are the real images from the group's gallery (`~/workspace/cedar-rail-trail-gallery/`), shown here as web-size copies embedded in the page. Full-resolution originals are in `images/` in the local site folder — upload them to `images/` in this repo (via the GitHub web UI) and change the `<img src>` values to the `images/` files to serve full-size versions.

Sources and credits are in each photo caption. Permissions/credit for public use of some photos/maps are not yet fully resolved — check before using them elsewhere.

## Still placeholder (not connected yet)

- Real story titles, audio files, and transcripts (Stories page)
- Real volunteer event dates/times/towns (calendar currently shows sample events, clearly marked)
- Sub-tasks inside the Sitting petitions / Pop up petitions drop-downs (to be confirmed)
- Volunteer email alerts to the petition lead, and the admin sign-up list (sign-ups are saved in the visitor's browser only for now)
- Mass email list, sending, and open/reply tracking
- Analytics data — real counts, like the colouring apps: the site sends anonymous events (page views, referral, device, time on page, clicks) to the shared Colouring Book Analytics web app with book "cedar", which stores them on the "cedar" tab of the Colouring Book Analytics Sheet, and admin.html reads them back (cedar rows only) and shows them in plain English. No new script was needed — the colouring web app was already deployed and authorised since 2026-11-05, which is also why no authorisation warning came up. The unused standalone Cedar script is kept in ~/workspace/cedar-rail-analytics/cedar-analytics-apps-script.js for reference; the separate "Cedar Rail Trail Analytics" Sheet is not used.
- Admin login — no credentials are set in this repo.
- The Cedar Rail AI video (Our Goal page video section is a placeholder player)

## Accuracy

All images must be accurate — no AI-generated or invented photos or maps. Stories are witness/public-use material, not land-title facts. Only land titles count as facts for the who-bought-what timeline. The last 1 km (Holden Lake to Boat Harbour, Sec. 11–12, Range 4) is private Kenary Cove land with no proven public right-of-way — do not encourage anyone to walk on blocked trails.

Contact: Cedar.rtp.info@gmail.com
