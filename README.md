# Amogh Caterers (AC) — Light Lilac & Botanical Teal Catering Showcase

A static Indian catering showroom built with **React + TypeScript + Vite + Tailwind CSS + Zustand + Three.js**, featuring a completely distinct **Light Lilac (`#F6F2FB` / `#C8B4E6`) & Deep Botanical Emerald Teal (`#1A4D46`)** visual identity while preserving the full menu, portion engine, packages, builder, cart, and WhatsApp enquiry workflow.

## Key Features

- **Light Lilac & Botanical Teal Theme (Default Light Mode + Dark Mode Toggle)**: Luminous pearl-lilac canvas with deep emerald-teal accents, `Fraunces` editorial serif headings, `Newsreader` accents, and `Plus Jakarta Sans` UI copy. Toggle smoothly to **Botanical Night** dark mode anytime.
- **Interactive 3D AC Emblem & Spinning Thali Showcase**: Perspective-tilt `AC` jasmine-lotus monogram medallion (`src/components/ui/ShinyLogo3D.tsx`) and hover-to-zoom spinning thali showcase (`src/components/ui/SpinningThaliShowcase.tsx`).
- **Complete Indian Catering Menu & Ready Packages**: All 9 categories, full dishes catalogue, Veg / Non-Veg / Jain Option indicators, spice levels, and curated packages.
- **Guest Volume Meter & Kg / Litre Calculator**: Real-time portion estimation with course-sharing dilution across 10–2,000 guests.
- **Interactive Menu Builder, Slide-Over Cart & Full Cart Review**: Add/remove packages, à la carte dishes, and optional event services.
- **Multi-Language Reading Experience**: English/Hinglish, Hindi (`हिन्दी`), Marathi (`मराठी`), and Telugu (`తెలుగు`), with WhatsApp enquiries always cleanly formatted in English.
- **Direct WhatsApp Enquiry Workflow**: Validated form generating a structured summary ready to send via `https://wa.me/...`.
- **Automated GitHub Pages Deployment**: Configured via `.github/workflows/deploy.yml`.

## Local Development

```bash
npm ci
npm run dev
```

## Verification & Build

```bash
npm run lint
npm test
npm run build
```

## Customization

Edit `src/config/business.ts` to update phone numbers, WhatsApp number, email, address, and Google Maps embed URLs before publishing.
