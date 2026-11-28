# notyourintelligence.dev

Sito di una pagina per **Local AI Italia (LAI)**, la community italiana sull'AI in locale. Il messaggio è «not your compute, not your intelligence». Il sito è in inglese (`lang="en"`).

Ramo di lavoro: `cryptosecco/nyi-struttura-seo`. Nessun push, nessun progetto Vercel, nessun deploy: quelli li decide Danilo.

## Comandi

Serve Node `>= 20.9`.

```sh
npm install
npm run dev
npm run build
npm run start
npm run typecheck
```

`npm run build` produce pagine statiche. Dipendenze fissate in `package.json` e `package-lock.json` (Next.js 16.4.6, React 19.3.1, TypeScript 7.0.2). `npm audit` non segnala avvisi.

Lighthouse non è stato misurato qui: questo ambiente non avvia Chrome. Dopo `npm run build && npm run start`, in un browser normale:

```sh
npx lighthouse http://127.0.0.1:3000 --only-categories=accessibility,seo
```

## Struttura

```
app/layout.tsx            metadata, JSON-LD, skip link
app/page.tsx              segnaposto della home
app/globals.css           stili del segnaposto
app/not-found.tsx
app/icon.tsx              favicon 32
app/apple-icon.tsx        icona 180
app/icon-192/route.tsx    icona 192
app/icon-512/route.tsx    icona 512
app/opengraph-image.tsx   card Open Graph col motto
app/twitter-image.tsx     stessa card per X
app/manifest.ts
app/robots.ts             crawler di ricerca e AI, Content-Signal
app/sitemap.ts
app/index.md/route.ts     la pagina in Markdown
app/llms.txt/route.ts
app/llms-full.txt/route.ts
lib/site.ts               testi, link, URL canonico
lib/copy.ts               Markdown, llms.txt, JSON-LD
lib/images.tsx            disegno di icone e card
lib/http.ts
next.config.ts            header di sicurezza e GEO, rewrite di /favicon.ico
```

## SEO

- Title, description, canonical `https://notyourintelligence.dev`, Open Graph e Twitter card (`summary_large_image`, creator `@ilseccoz`).
- Immagine OG e Twitter generate, 1200×630, col motto.
- Favicon, apple touch icon, icone 192 e 512, `manifest.webmanifest`.
- `robots.txt` e `sitemap.xml`.
- JSON-LD `Organization` (Local AI Italia) con `sameAs` verso il Telegram e il sito, più `WebSite` collegato come publisher.

## GEO

- `/llms.txt` e `/llms-full.txt`, linkati con `Link: rel=describedby` e `<link rel="describedby">`.
- `/index.md`, stessa copia della home, `Content-Type: text/markdown`, link alternativo in head, in footer e nella sitemap. Header `Link: rel=canonical` verso la home.
- Il testo della home è nell'HTML del server. Nessun client component.
- `robots.txt` lascia passare i crawler AI (niente `Disallow`). `Content-Signal: search=yes, ai-input=yes, ai-train=yes` e `tdm-reservation: 0`.
- `Access-Control-Allow-Origin: *` su llms.txt, llms-full.txt e index.md.

La home non fa content negotiation su `Accept`: la pagina statica è in cache a lungo e un `Vary` non affidabile mischerebbe HTML e Markdown. Gli agenti leggono `/index.md` e `/llms.txt`.

## Sicurezza

Header in `next.config.ts`: CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, HSTS. `X-Powered-By` è spento. La CSP non manda `upgrade-insecure-requests`, così un'anteprima HTTP locale non rompe i CSS; in produzione Vercel reindirizza a HTTPS e HSTS copre il resto.

## Dove mette le mani il design

1. `app/page.tsx` è il segnaposto. Sostituire il markup. Tenere un `h1`, il link al Telegram, i tre link nel piè e un `main` con `id="content"`.
2. `app/globals.css` è l'unico foglio di stile. Sostituirlo. Tenere contrasto alto, testo almeno a 16px, aree cliccabili almeno 48px, focus visibile. Niente testo solo-colore.
3. `lib/images.tsx` (e i file in `app/` che lo chiamano) è il marchio e la card sociale. Rifarli con l'identità, senza togliere `opengraph-image` e `icon`: i meta tag dipendono da quei file.
4. Se cambia il testo, cambiarlo in `lib/site.ts` e aggiornare `site.updated`. Da lì escono HTML, Markdown, llms.txt, metadata e JSON-LD.
5. Lo slug Telegram è `Local_AI_Itlia`, com'è pubblicato. Non correggerlo.
6. Niente testo essenziale solo in componenti client o dietro uno script. Niente dati personali oltre ai link già in `lib/site.ts`.
7. Font, script o immagini da un altro dominio vanno aggiunti alla CSP in `next.config.ts`.
