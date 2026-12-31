# Krithi Handmade

Next.js, TypeScript and Tailwind. Orders are sent as a WhatsApp message; there is no payment or database.

    npm run dev      # http://localhost:3000
    npm run build

Before launch:

- `src/lib/site.ts`: WhatsApp number, Instagram, email, then `preview: false`
- `src/lib/catalogue.ts`: real prices and details. Photos are `public/products/<design>-<type>.jpg`
- `src/app/about/page.tsx`: the real story
- `src/lib/making.ts`: your making steps and photos (`public/making`)
- `src/lib/note.ts`: your note, photo or video (`public/note`)
- `src/lib/policies.ts`: shipping, returns and privacy terms. They are samples: check every line
- `src/lib/reviews.ts`: real customer reviews. Sample cards show in preview only
- `src/lib/site.ts` `ready`: set `making`, `note` and `policies` to true once each is yours. Until then they are hidden when `preview` is false
