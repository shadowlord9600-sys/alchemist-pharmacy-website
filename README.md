# Alchemist Pharmacy — 30-Minute Delivery Website

Customer-facing website for **Alchemist Pharmacy** (Lahore), focused on
**30-minute home delivery** with WhatsApp ordering and branch maps.

- **Design:** minimalist, light green & white, professional animations
- **Pages:** Home · How It Works · About Us · Branches (Google Maps) · Contact
- **WhatsApp:** click-to-chat ordering on every page + a contact form that
  opens WhatsApp pre-filled
- **Stack:** plain static HTML / CSS / JS — no build step, no dependencies

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Configuration

- **WhatsApp number** — change `WA_NUMBER` once at the top of `script.js`.
- **Branches / map pins** — edit the `BRANCHES` array in `script.js`.
