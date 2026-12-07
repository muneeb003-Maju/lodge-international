# Lodge International — Website

Multi-page React (Vite) website for Lodge International, Karachi.
No database: all content lives in `src/data.js`; quote requests and newsletter sign-ups are saved in the visitor's browser (localStorage).

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
```

## Build
```bash
npm run build    # output in dist/
```

## Deploy (Vercel)
Import this repo in Vercel → Framework preset **Vite** → Build command `npm run build` → Output directory `dist`.

## Edit content
- `src/data.js` — company info, phone, email, services, industries, stats (sample figures — replace), trade regions, FAQ, demo tracking numbers
- `public/media/` — logo, photos, video
- `src/styles.css` — colours (navy `#0b1f3a`, blue `#1e5aa8`, red `#ed1c24`)

Pages use hash routes: `#home`, `#services`, `#service-sea`, `#industries`, `#process`, `#about`, `#track`, `#contact`.
