# notyourintelligence.dev

Sito di una pagina per **Local AI Italia (LAI)**, la community italiana sull'AI in locale. Il messaggio è «not your compute, not your intelligence». Il sito è in inglese (`lang="en"`).

Rami: `cryptosecco/nyi-struttura-seo` (struttura, SEO, GEO) e `cryptosecco/nyi-design` (design, che parte dal primo). Nessun push, nessun progetto Vercel, nessun deploy: quelli li decide Danilo.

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

Lighthouse 13.6.0 con Chrome for Testing 156 headless, su `npm run build && npm run start` in locale, tre giri per profilo (28/11/2026):

| | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| mobile | 100 | 100 | 100 | 100 | 0,8 s | 0 | 30-50 ms |
| desktop | 100 | 100 | 100 | 100 | 0,2 s | 0 | 0 ms |

Per rifarlo:

```sh
CHROME_PATH=/percorso/di/chrome npx lighthouse@13.6.0 http://127.0.0.1:3000 \
  --only-categories=performance,accessibility,best-practices,seo
npx lighthouse@13.6.0 http://127.0.0.1:3000 --preset=desktop
```

## Struttura

```
app/layout.tsx            metadata, JSON-LD, skip link, font
app/page.tsx              la home: motto, bottone, piè di pagina
app/globals.css           l'unico foglio di stile
components/join-splash.tsx  bottone e splash con la mappa (unico client component)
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
lib/site.ts               testi, link, URL canonico (anche quelli del bottone e della splash)
lib/copy.ts               Markdown, llms.txt, JSON-LD
lib/images.tsx            disegno di icone e card
lib/motto.ts              righe del motto e loro larghezze misurate
lib/map.ts                posizione dell'Italia sulla mappa (generato)
lib/fonts.ts              font self-hosted
lib/http.ts
assets/world-map.svg      mappa del mondo (generata)
assets/fonts/             woff2 per il sito, ttf per le immagini, licenze OFL
scripts/build-map.mjs     genera la mappa e lib/map.ts da Natural Earth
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
- Il testo della home è nell'HTML del server. Un solo client component, il bottone con la splash: arriva già renderizzato nell'HTML e senza JavaScript il bottone resta un link al Telegram.
- `robots.txt` lascia passare i crawler AI (niente `Disallow`). `Content-Signal: search=yes, ai-input=yes, ai-train=yes` e `tdm-reservation: 0`.
- `Access-Control-Allow-Origin: *` su llms.txt, llms-full.txt e index.md.

La home non fa content negotiation su `Accept`: la pagina statica è in cache a lungo e un `Vary` non affidabile mischerebbe HTML e Markdown. Gli agenti leggono `/index.md` e `/llms.txt`.

## Sicurezza

Header in `next.config.ts`: CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, HSTS. `X-Powered-By` è spento. La CSP non manda `upgrade-insecure-requests`, così un'anteprima HTTP locale non rompe i CSS; in produzione Vercel reindirizza a HTTPS e HSTS copre il resto.

## Design

La pagina è una scheda elettronica: verde del solder mask per la superficie, bianco della serigrafia per le parole, oro dei pad per quello che si tocca. Il motto rifà «not your keys, not your coins»: il tono è quello di un manifesto, scritto sull'hardware.

- **Prima schermata.** Il motto in Big Shoulders Display 900, maiuscolo, su quattro righe che arrivano tutte alla stessa larghezza. Ogni riga ha la sua dimensione, calcolata in CSS dalla larghezza della riga in em (`lib/motto.ts`), senza JavaScript. Su schermi larghi il blocco si adatta anche all'altezza e il bottone sta a destra; su telefono il motto prende tutta la larghezza e il bottone sta in basso. Dopo «COMPUTE,» c'è un po' più di spazio: è la pausa fra le due metà e tiene la virgola lontana dalla riga sotto.
- **Bottone e splash** (`components/join-splash.tsx`). Nell'HTML il bottone è un link al Telegram. Con JavaScript apre un `<dialog>` modale a tutto schermo con la mappa: Esc o «Close» chiudono, all'apertura il focus va sul segnaposto e alla chiusura torna al bottone. Ctrl/Cmd-clic sul bottone va dritto al Telegram.
- **Segnaposto.** Hover o focus da tastiera mostrano l'etichetta «LAI · Local AI Italia» con «Join on Telegram»; il clic apre https://t.me/Local_AI_Itlia in una scheda nuova. Al tocco il primo tap mostra l'etichetta, il secondo (sul pin o sul bottone dorato) apre il gruppo; un tocco altrove la chiude. L'etichetta va sotto il pin quando sopra non c'è spazio (schermi larghi e bassi). Sotto la mappa resta il link testuale al gruppo.
- **Mappa.** `assets/world-map.svg`, da Natural Earth 1:110m (pubblico dominio), proiezione Equal Earth, senza Antartide, nessuna libreria. Il pin sta sul centroide dell'area dell'Italia continentale, 12,22° E 43,47° N, calcolato dai dati e verificato dentro il poligono. 17 KB gzip, scaricata solo all'apertura della splash o al passaggio sul bottone. Su schermi stretti la mappa si ingrandisce ed è centrata sull'Italia.
- **Font** self-hosted in `assets/fonts`, sottoinsieme latin, 35 KB in tutto: Big Shoulders Display 900 e Martian Mono 400/600, licenza SIL OFL.
- **Movimento** solo nella splash: dissolvenza, zoom della mappa verso l'Italia, pin che cade, anelli che pulsano. Con `prefers-reduced-motion` restano solo i cambi di stato.
- **Accessibilità.** Coppie di testo sopra AA: bianco su verde 8,7:1, verde chiaro su verde 6,2:1, oro su verde 5,9:1, inchiostro su oro 10,4:1. Testo almeno a 16px, aree cliccabili almeno 48px, focus oro visibile.
- **Immagini social.** La card OG ripete il poster a quattro righe; le icone portano il marchio LAI.

Le schermate prima e dopo il design non sono nel repository: stanno in `~/orca/regia/.stato/consegne/notyourintelligence/screenshots/`.

Per rigenerare la mappa (i GeoJSON non sono nel repository):

```sh
curl -LO https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson
curl -LO https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson
node scripts/build-map.mjs ne_110m_land.geojson ne_110m_admin_0_countries.geojson
```

## Regole per chi tocca la pagina

1. Tenere un `h1`, il link al Telegram, i link nel piè e un `main` con `id="content"`.
2. Se cambia il testo, cambiarlo in `lib/site.ts` e aggiornare `site.updated`. Da lì escono HTML, Markdown, llms.txt, metadata e JSON-LD. Se cambia il motto, rimisurare le righe in `lib/motto.ts`: la build si ferma se ne manca una.
3. Lo slug Telegram è `Local_AI_Itlia`, com'è pubblicato. Non correggerlo.
4. Niente testo essenziale solo in componenti client o dietro uno script. Niente dati personali oltre ai link già in `lib/site.ts`.
5. Font, script o immagini da un altro dominio vanno aggiunti alla CSP in `next.config.ts`.
