# Electric Scooter — EV-B Landing Page

A modern, responsive electric scooter landing page built with **Next.js 16**, **React 19**, **Three.js** (3D model), and **Tailwind CSS**.

![EV-B Scooter](electricscooter/public/scooter.png)

---

## Tech Stack

| Tech           | Version       |
| -------------- | ------------- |
| Next.js        | 16.1.6        |
| React          | 19            |
| Three.js / R3F | ^0.183 / ^9.5 |
| Tailwind CSS   | v4            |
| Lucide React   | ^0.576        |

---

## Project Structure

```
electricscooter/
├── app/
│   ├── globals.css        # Global styles & Tailwind
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   └── ui/
│       ├── button.tsx         # Reusable Button component
│       └── scooter-model.tsx  # Interactive 3D scooter (Three.js)
├── features/
│   ├── layout/
│   │   └── navbar.tsx     # Navigation bar
│   └── pages/
│       └── hero.tsx       # Hero section
├── lib/
│   └── utils.ts           # Utility helpers (cn)
└── public/
    ├── scooter.png         # Scooter image asset
    └── model/e-scooter/   # GLTF 3D model files
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production     |
| `npm start`     | Start production server  |
| `npm run lint`  | Run ESLint               |

---

## Features

- 3D interactive scooter model rendered with `@react-three/fiber` and `@react-three/drei`
- Animated floating + auto-rotate effect on the 3D model
- Fully responsive hero section with decorative teal circles
- Vertical sidebar with "The Concept" and "Electric-B" labels
- Scooter specs card (speed, battery range, charging time)
- Pre-Order CTA button
- Built with **shadcn/ui** component conventions
