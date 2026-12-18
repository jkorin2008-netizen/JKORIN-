# J.Korin Spinning — multi-page website starter

This is a responsive, static HTML/CSS/JavaScript website package designed for J.Korin Spinning. It takes broad inspiration from the clear corporate navigation and product-led presentation of leading yarn-company websites, but uses its own J.Korin brand direction and original logo.

## Visual direction
- Brand palette: deep plum, J.Korin green, warm ivory, soft sage and restrained brushed-sand accents.
- Original J.Korin logo is used without recolouring or redrawing.
- Product imagery is drawn from the J.Korin image files available in the project library.
- Layout is responsive for desktop, tablet and mobile.

## Pages included
- `index.html` — Home
- `about.html` — Company profile
- `products.html` — searchable/filterable product categories
- `mono-filament.html` — Mono Filament Yarn
- `mother-yarn.html` — Mother Yarn
- `recycled-yarn.html` — Recycled Yarn
- `textured-yarn.html` — Textured Mono Filament Yarn
- `cocoon-bobbins.html` — Cocoon / Embroidery Bobbins
- `dyed-yarn.html` — Dope Dyed POY / FDY / PTY
- `manufacturing.html` — Manufacturing & infrastructure
- `quality.html` — Quality approach
- `global-presence.html` — Global business enquiries and location
- `careers.html` — General career application form
- `contact.html` — Contact and enquiry form
- `thank-you.html` — Form confirmation page

## Preview locally
Open `index.html` in a modern browser. Keep the `assets` folder, `styles.css`, `script.js`, `sitemap.xml` and `robots.txt` beside the HTML pages.

## Publish to GitHub Pages
1. Extract the ZIP.
2. Upload the **contents** of this folder to the root of the GitHub Pages repository (or the required publishing folder).
3. In GitHub, open **Settings → Pages** and confirm the publishing branch/folder.
4. Wait for GitHub Pages to publish, then test every navigation link on desktop and mobile.

## Important setup before public launch
### 1) Contact forms
The enquiry and careers forms use FormSubmit (`https://formsubmit.co/info@jkorin.com`) so that a static GitHub Pages site can send submissions to the company inbox without a custom server. FormSubmit requires the inbox owner to complete its first-use email verification/activation. Submit a test form and follow the activation email before announcing the forms as live. For a production site with lead storage, spam controls, attachments and an admin dashboard, connect a proper backend/CRM instead.

### 2) WhatsApp
The floating WhatsApp button is set to the public India-market contact number currently listed on the J.Korin company website: `+91 99138 16161`. Confirm that this number is WhatsApp-enabled and approved for website enquiries before publishing. To change it, edit `JKORIN_WHATSAPP_NUMBER` in `script.js` (country code first, digits only).

### 3) Company details and claims
The company profile page uses the currently published J.Korin information for its 2008 establishment, 8,400 MT/year capacity, 700+ splitting machines and 5 direct split warping machines. Please have the company team reconfirm these figures and approved wording before the production launch. Product specifications, deniers, shade charts, certifications and export-country lists are not invented in this starter; add only verified company-approved details.

### 4) Factory photography and product imagery
This package includes available J.Korin yarn product images and the original logo. A complete set of current high-resolution factory, laboratory, people-at-work and certification images was not available in the selected project assets. Replace/add those originals in `assets/` before launch; do not use generic factory images as if they belonged to J.Korin.

### 5) Catalogue download
The current call-to-action requests the latest catalogue by email because a verified, final PDF catalogue was not available in the assets. Add the approved catalogue file and update the button when it is ready.

## Technical note
This is a static front-end website. It does not yet include a database, admin dashboard, CRM, applicant tracking system, automated stock/product management or website login. Those require a backend/third-party service and secure configuration. The forms are wired to FormSubmit pending its activation.
