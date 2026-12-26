# Savera Modular Furniture & Interiors — business website

Static website (Basic package, ₹5,000: no admin panel, no login) for **Savera Modular Furniture and Interiors Pvt Ltd**,
Khasra No. 15, Habibpur, Main Chauganpur Road, Ecotech III, Greater Noida (contact: Gautam).

Plain HTML, CSS and JavaScript — no server, database or framework. Works on Vercel, Netlify, GitHub Pages or any web host.

## Pages
- **Home** — sliding hero, client names, about, stats, 8 services, kitchens & wardrobes gallery, commercial highlights
  (airports, offices, hospitality), factory and machines, 5-step process, materials & finishes, call-to-action.
- **Services** — 8 detailed services (modular kitchens, wardrobes & walk-ins, complete home interiors, office & commercial
  furniture, hotels & retail, false ceilings, dry walls & partitions, painting / doors / finishing), each with layouts,
  finishes and scope lists, a photo gallery and enquiry buttons; plus "Who we work with".
- **Projects** — portfolio of 86 photos with filters (Kitchens, Wardrobes, Homes, Offices, Hospitality, Airports &
  infrastructure) and a lightbox, plus a table of 29 notable completed projects from the company profile.
- **About** — company story, directors (Vivake Kumar, Siddharth Tripathi), factory set-up, why Savera, client names.
- **Contact** — phones, WhatsApp, email, address, map, and an enquiry form that opens a ready-to-send WhatsApp message
  (or an email) with all the details. No server is needed.
- SEO: titles, descriptions, Open Graph tags, LocalBusiness structured data, sitemap.xml, robots.txt, 404 page.

## Editing
All text, phone numbers, services and the project list are in `build/data.mjs`. After editing, run:

```bash
node build/build.mjs      # regenerates index.html, services.html, projects.html, about.html, contact.html, 404.html
```

Photos are in `assets/img/work/` (`name.webp` full size and `name-sm.webp` thumbnail); their titles and categories are in
`build/photos.json`. To preview locally: `python3 -m http.server 8000`, then open http://localhost:8000.

## Deploying (Vercel)
Import the repository in Vercel as a static site (Framework preset: **Other**, no build command, output directory: root).
No environment variables are needed. After the domain is live, set `url` in `build/data.mjs` and rebuild (used in the
sitemap and SEO tags).

## To confirm with the client
1. **WhatsApp number for enquiries.** The form and WhatsApp buttons go to **97175 59066** (Gautam, from the lead sheet).
   The company profile lists 96509 90445 and 88609 75687 — all three are shown on the site. Change `whatsapp` in
   `build/data.mjs` if another number should receive enquiries.
2. **PIN code.** The company profile says 201306, the lead sheet 201318. The site uses 201306 (from the profile).
3. **Opening hours** — not known, so none are shown.
4. **Photos.** All photos come from the client's sales profile and kitchen / wardrobe PDFs; captions use the locations
   written there. Client names (L&T, Adani, Airtel, Tech Mahindra, etc.) are shown as text only, not logos — confirm the
   client is happy to list them. Higher-resolution originals would improve quality.
5. **Stats.** "50+ years of combined leadership experience" adds the directors' 39 + 13 years; "15+ cities" counts the
   project locations in the profile. Confirm, or ask for real figures (e.g. number of projects completed).
6. **Logo.** Taken from the PDFs (sunrise + houses). A high-resolution or vector file would be sharper.
7. **Domain.** Basic package includes configuring their existing domain (if they have one).
