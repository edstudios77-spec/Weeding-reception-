# Victor & Bernice · Wedding Website

Live at **https://victor-and-bernice.vercel.app**. Every push to this branch redeploys automatically.

One website for the whole day:

| Page | What guests do there |
|------|----------------------|
| `index.html` | Home page with links to everything |
| `program.html` | Ceremony program / order of service |
| `reception.html` | Reception schedule and menu |
| `tables.html` | Guests search their name and get an animated table reveal. Table QR codes open `tables.html?table=N` |
| `rsvp.html` | Reserve your seat: guests confirm attendance and register the people coming with them |
| `photos.html` | Take or upload photos straight from their phone |
| `story.html` | How the couple met and their journey (chapters in `assets/config.js`) |
| `admin.html` | **For the couple only.** Dashboard: guest count, sides, guest list (CSV), table assignment and plan, QR printing, photo book |
| `gallery.html` | **Admin only.** The photo book: page-turning book, photo wall and slideshow of every guest photo |
| `qr-codes.html` | **Admin only.** Printable QR signs for every page, plus one card per table (`tableCount`) |

## 1. Add your details and photos

Edit **`assets/config.js`**. Everything is in that one file: names, monogram, date (for the countdown), the "wedding day" timeline, venues, program items, menu, RSVP link and the guest list with table numbers.

Add three photos of the couple to **`assets/images/`**:

| File | Where it shows |
|------|----------------|
| `hero.jpg` | Big opening photo, and the dark background on computers |
| `couple-1.jpg` | Middle of the home page, and the top of every inner page |
| `couple-2.jpg` | Above the "Share the love" section |

Portrait (tall) photos look best. Until they're added, a soft placeholder shows.

## Pages added from the reference site

| Page | Link | Filled from `assets/config.js` |
|------|------|------|
| Smoky directory | home page, under the hero | every page below, plus directions to both venues |
| Wedding details | `/details` | dates, venues, `headcountNote`, `styleGuide.dressCode`, `contacts`, hashtag |
| Style guide | `/style-guide` | `styleGuide` (colours, sections, optional `images`) |
| Meet the bridal party | `/bridal-party` | `bridalParty` (hidden from menus until someone is added) |
| Reception menu | `/menu` | `menu` (hidden until a section is added) |
| Accommodation | `/accommodation` | `accommodation` (hidden until a place is added) |
| View invitation | `/invitation` | names, date, venues; share and add-to-calendar buttons |

## 2. Seat reservations (built in)

Guests open **Reserve your seat** (`/reserve`) and add their own name, side and phone (one person per reservation).
That is your attendance list, viewable and downloadable (CSV) on the admin page.

- Reservations close at `seating.closes` in `assets/config.js`.
- **You arrange the tables yourselves**: on the admin page, type a table number next to each guest (it saves instantly;
  empty or 0 takes them off a table). "Show only guests without a table" helps you finish. Tap a name in the table plan to move someone.
- Guests search their name on **Find your table** (`/table`). Until you give them a table they see "You're on the list".
- Each printed table card links to `/table?table=N`, which lists who sits there.
- The headcount line shown on the reservation page is `headcountNote` in `assets/config.js`.

## 3. Put it online (free, on Vercel)

1. Sign in at <https://vercel.com> with GitHub. Click **Add New → Project** and import this repository. No build settings are needed. Click **Deploy**.
2. In the project, open **Storage → Create → Blob**, choose **Private** access and connect it to this project. Vercel adds `BLOB_READ_WRITE_TOKEN` for you.
3. Open **Settings → Environment Variables** and add `GALLERY_PIN` set to a passcode only you know, for example `Love2026!`.
4. Open **Deployments**, click **⋯ → Redeploy** on the latest one so the new settings take effect.

Your site will be at an address like `https://your-project.vercel.app`. You can attach your own domain under **Settings → Domains**.

## 4. Print the QR codes

Open `https://<your-site>/qr-codes.html`. The QR codes point at your live address automatically. Click **Print all**, or **Download PNG** on any single code to use it in your program booklet, signs or table cards.

- **Ceremony Program** QR goes in the church or on the program booklet
- **Reception Program**, **Find Your Seat** and **Share Your Photos** QRs go at the reception entrance
- One **table card** per table. Scanning it shows the table and who is seated there
- **RSVP** QR goes on invitations

If you change the guest list later, reprint only the table cards. Page QR codes never change.

## 5. After the wedding: see the photos

Go to `https://<your-site>/gallery.html`, enter your `GALLERY_PIN`, and browse or download every photo. Guests can't see the album. Each photo is shrunk on the guest's phone to at most 2000px before uploading, so uploads stay fast on mobile data.

To download everything at once, use the file browser under Vercel → **Storage → your Blob store**.

## Notes

- Free Vercel Blob storage covers a typical wedding's photos. Check the current limits on Vercel's pricing page if you expect thousands of pictures.
- Anyone with the link to `photos.html` can upload. Only someone with the passcode can view.

## Run it locally

```bash
npm install
```

```bash
npm run dev
```

Opens on http://localhost:3000 with working reservations and uploads (stored in `.local-store/`, passcode `1234`).
