# Sameer Steels Website

Static landing page for **Sameer Steels (SS)**, an MS wire manufacturing business.

## Files

- `index.html` - Page structure and sections
- `style.css` - Responsive styling
- `script.js` - Mobile menu interaction

## Sections Included

- Header with SS logo text
- Hero section
- About Sameer Steels
- Products section (MS wire)
- Factory gallery placeholders
- End product photo placeholders
- Why Choose Us
- Contact section
- WhatsApp button

## Contact Details

- Phone / WhatsApp: +91 9896234331
- Email: sameersteels17@gmail.com
- Address: Plot No 9, Shayam Ispat, Industrial Area, Hisar, Haryana 125001

## SEO

- `robots.txt` and `sitemap.xml` live at the repo root. Update `<lastmod>` in the sitemap and add any new page URLs whenever pages change.
- Business details are also in the LocalBusiness JSON-LD block in `index.html`. Keep the name, address and phone identical there, on the page, and on the Google Business Profile.
- Images are served as WebP. `assets/banner.jpg` is kept as JPEG for social share previews (`og:image`).

## GitHub Pages

This repository now includes a GitHub Actions workflow (`.github/workflows/deploy-pages.yml`) that deploys the root static site to GitHub Pages on every push to `main`.

### Make the website live

1. Push your changes to the `main` branch.
2. In GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Wait for the **Deploy static site to GitHub Pages** workflow to complete.

Your live site URL format is:

`https://<github-username>.github.io/<repository-name>/`

For this repository, it will be:

`https://akshaykumar12527.github.io/sameer_steels_website/`