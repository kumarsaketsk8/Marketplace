# PineOne Marketplace frontend

Standalone React (JavaScript), Vite, and Tailwind CSS frontend. The existing PineOne application at the repository root remains separate.

## Run locally

Requires Node.js 20.19+ (or 22.12+ for Node 22).

```sh
cd Marketplace
npm install
npm run dev
```

Use `npm run build` to create a production build and `npm run preview` to preview it locally.

## Structure

```text
Marketplace/
├── public/             Static files served as-is
├── src/
│   ├── app/            Application entry component and future app-level setup
│   ├── assets/         Imported images, fonts, and other assets
│   ├── components/     Shared UI components
│   ├── features/       Feature-specific components, logic, and data
│   ├── hooks/          Shared React hooks
│   ├── lib/            Shared utilities and integrations
│   ├── pages/          Page-level components
│   ├── styles/         Tailwind entry and shared styles
│   └── main.jsx        React entry point
├── index.html
└── vite.config.js
```

The working problem-framing and IA documents remain in this folder. Feature implementation and routing can be added as the product direction is confirmed.
