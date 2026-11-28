# Bernice & Victor · Wedding Website

Live at **https://bernice-and-victor.vercel.app**. Every push to this branch redeploys automatically.

One website for the whole day:

| Page | What guests do there |
|------|----------------------|
| `index.html` | Home page with links to everything |
| `program.html` | Ceremony program / order of service |
| `reception.html` | Reception schedule and menu |
| `tables.html` | Search their name to find their table. Table QR codes open `tables.html?table=N`, which shows who sits there |
| `rsvp.html` | Your Google Form for RSVPs, shown inside the site |
| `photos.html` | Take or upload photos straight from their phone |
| `story.html` | How the couple met and their journey (chapters in `assets/config.js`) |
| `admin.html` | **For the couple only.** Passcode login, then links to QR printing, the photo album and RSVP responses |
| `gallery.html` | **Admin only.** Every photo guests shared |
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

## 2. Create the RSVP Google Form

1. Go to <https://forms.google.com> and click **Blank form**. Title it something like "RSVP for our wedding".
2. Add these questions:
   - **Full name**: Short answer, required
   - **Will you attend?**: Multiple choice ("Joyfully accepts" / "Regretfully declines"), required
   - **Number of guests in your party (including you)**: Dropdown, 1–5
   - **Phone number**: Short answer
   - **Dietary requirements**: Short answer
   - **Message for the couple**: Paragraph
3. Under **Responses**, click **Link to Sheets** so every reply lands in a Google Sheet.
4. Click **Send**, then the link icon. Untick "Shorten URL" and copy the full `docs.google.com/forms/...` link.
5. Paste that link into `rsvp.googleFormUrl` in `assets/config.js`. With the full link the form shows inside the website; a short `forms.gle` link only shows a button that opens the form.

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
