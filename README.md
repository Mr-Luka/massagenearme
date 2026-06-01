# Massage Near Me — Website

A luxury mobile massage therapy website built with React.

## Quick Start

### Prerequisites
- Node.js (v16 or higher) — download at https://nodejs.org
- A code editor (VS Code recommended)

### Setup & Run

1. **Unzip** this folder anywhere on your computer

2. **Open terminal** in VS Code:
   - Open VS Code
   - File → Open Folder → select the `massage-site` folder
   - Terminal → New Terminal

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```
   → Your site opens at http://localhost:3000

---

## Customizing Your Site

### Update Your Phone Number
Search for `(310) 555-0100` across all files and replace with your real number.
Files to update: `Hero.jsx`, `Pricing.jsx`, `Contact.jsx`

### Update Your Pricing
Open `src/components/Pricing.jsx` — find the `plans` array and update `price` values.
Add-on prices are in the `addonPrices` array in the same file.

### Update Your Location / Coverage Area
- In `Hero.jsx`: update `"Luxury Mobile Massage · Los Angeles"`
- In `Contact.jsx`: update the hours/availability line
- In `Footer.jsx`: update the city

### Update the Credentials / Bio
Open `src/components/About.jsx` and update the paragraph text and credentials list.

### Add Your Real Photos
Replace `https://images.unsplash.com/...` URLs in any component with your own image paths.
Put your photos in `src/assets/` and import them:
```js
import myPhoto from '../assets/my-photo.jpg';
// then use: src={myPhoto}
```

### Change the Business Name / Logo
Once you have a logo, open `src/components/Navbar.jsx` and replace the text logo with an `<img>` tag.

---

## Building for Production

When ready to deploy your site:
```bash
npm run build
```
This creates a `build/` folder you can upload to any web host (Netlify, Vercel, etc.)

---

## Site Sections
- **Hero** — Headline, stats, call to book
- **Services** — All 6 massage types with photos
- **Experience** — All complimentary amenities + linen quality
- **Add-ons** — 3 specialty add-on services
- **Pricing** — 4 pricing tiers (60/90 min, single/couples)
- **About** — Your story, credentials, where you go
- **Contact** — Call/text to book
- **Footer** — Navigation + copyright

---

Made with React · Fonts: Cormorant Garamond + DM Sans
