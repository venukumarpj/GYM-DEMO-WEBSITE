# IRONFORGE FITNESS — React + Tailwind Demo

A responsive, single-page gym website demo built with React, Vite and Tailwind CSS. It uses custom CSS for the visual design and Lucide icons.

## Requirements

- Node.js 18.0 or newer
- npm
- Internet connection for Google Fonts and remote Unsplash photos

## Run locally

```bash
# 1. Extract the project ZIP and open this folder in a terminal
cd ironforge-fitness

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in the `dist/` folder. Deploy that folder using Vercel or Netlify, or connect the repository for automatic deployments.

## Included features

- Responsive navigation with mobile menu
- Hero section and calls to action
- About, programs, trainers, membership, gallery, testimonials, FAQ and contact sections
- Membership enquiry / free trial modal
- Required-field and email/phone validation
- WhatsApp contact link
- Email-app handoff (`mailto:`) on form submission
- Responsive layouts for mobile, tablet and desktop

## Important demo notes

This is a fictional showcase website. IRONFORGE FITNESS, the address, phone number, email, prices, trainer profiles, member counts, opening hours and testimonial are placeholders. Replace them with verified details before presenting a customized client website as a real business.

The enquiry form currently opens the visitor's default email application. It does **not** store submissions or send them to a server. For a production website, connect the form to a secure backend/API or a trusted form service, add spam protection, publish a privacy notice, and obtain consent before collecting personal information.

Replace all bracketed footer placeholders in `src/App.jsx` (address, phone, email, working days, and opening/closing times) with the client's verified details. Also replace `PHONENUMBER` in the WhatsApp link with the client's WhatsApp number in international format (digits only), and update the social links.

## Customize

- Brand name and content: `src/App.jsx`
- Colors, layout and responsive styling: `src/index.css` (`--orange` is the accent color)
- Page title and metadata: `index.html`
- Images: replace the Unsplash image URLs in `src/App.jsx` and `src/index.css` with client-approved images.
