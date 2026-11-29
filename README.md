# notyourintelligence.dev

Sito mondiale di **Not Your Intelligence**, la community di chi fa girare l'AI sul proprio hardware. Tre pagine, home, manifesto e about, ognuna in una sola schermata (`100dvh`, il documento non scrolla). Il messaggio è «not your compute, not your intelligence». Il sito è in inglese (`lang="en"`).

Repository pubblico: https://github.com/cryptosecco/notyourintelligence. Il sito va su Vercel con la CLI, prima in anteprima (`vercel deploy --target=preview`); la produzione la decide Danilo. Il repository non è collegato al progetto Vercel.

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
| mobile | 100 | 100 | 100 | 100 | 0,8 s | 0 | 10-30 ms |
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
app/manifesto/page.tsx    il manifesto, una schermata
app/manifesto.md/route.ts il manifesto in Markdown
app/about/page.tsx        about: Stocastic Parrot e Domslab
app/about.md/route.ts     about in Markdown
app/globals.css           l'unico foglio di stile
components/site-footer.tsx  piè condiviso: link di pagina e site.credits
components/join-splash.tsx  bottone e splash con la mappa (unico client component)
components/flag.tsx       bandiere SVG delle etichette sulla mappa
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
lib/map.ts                viewBox della mappa e posizione dell'Italia (generato)
lib/projection.ts         Equal Earth: da lat/lon a posizione sulla mappa
lib/communities.ts        legge e controlla data/communities.json
data/communities.json     le community sulla mappa
lib/fonts.ts              font self-hosted
lib/http.ts
assets/world-map.svg      mappa del mondo (generata)
assets/fonts/             woff2 per il sito, ttf per le immagini, licenze OFL
scripts/build-map.mjs     genera la mappa e lib/map.ts da Natural Earth
next.config.ts            header di sicurezza e GEO, rewrite di /favicon.ico
.github/ISSUE_TEMPLATE/community.yml  modulo «Submit your local AI community»
LICENSE                   MIT per il codice; mappa, font e dati con i loro termini
```

## SEO

- Title, description, canonical `https://notyourintelligence.dev`, Open Graph e Twitter card (`summary_large_image`, creator `@ilseccoz`).
- Immagine OG e Twitter generate, 1200×630, col motto.
- Favicon, apple touch icon, icone 192 e 512, `manifest.webmanifest`.
- `robots.txt` e `sitemap.xml`.
- JSON-LD `Organization` (Not Your Intelligence, `areaServed` Worldwide) con `sameAs` verso il Telegram e il sito, più `WebSite` collegato come publisher. Nessun `geo.region`.

## GEO

- `/llms.txt` e `/llms-full.txt`, linkati con `Link: rel=describedby` e `<link rel="describedby">`.
- `/index.md`, la home in Markdown, `Content-Type: text/markdown`, link alternativo in head, nell'header `Link` e nella sitemap. Header `Link: rel=canonical` verso la home. Tiene il nome della community, il link al manifesto e i link di `site.elsewhere`, che la home non mostra più.
- `/manifesto.md`, il manifesto in Markdown, con lo stesso meccanismo: alternato in head e nell'header `Link` di `/manifesto`, canonical verso `/manifesto`.
- Il testo della home e del manifesto è nell'HTML del server. Un solo client component, il bottone con la splash: arriva già renderizzato nell'HTML e senza JavaScript il bottone resta un link al Telegram.
- `robots.txt` lascia passare i crawler AI (niente `Disallow`). `Content-Signal: search=yes, ai-input=yes, ai-train=yes` e `tdm-reservation: 0`.
- `Access-Control-Allow-Origin: *` su llms.txt, llms-full.txt, index.md, manifesto.md e about.md.

Né la home né il manifesto fanno content negotiation su `Accept`: la pagina statica è in cache a lungo e un `Vary` non affidabile mischerebbe HTML e Markdown. Gli agenti leggono `/index.md`, `/manifesto.md` e `/llms.txt`.

## Sicurezza

Header in `next.config.ts`: CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, HSTS. `X-Powered-By` è spento. La CSP non manda `upgrade-insecure-requests`, così un'anteprima HTTP locale non rompe i CSS; in produzione Vercel reindirizza a HTTPS e HSTS copre il resto.

## Design

La pagina è una scheda elettronica: verde del solder mask per la superficie, bianco della serigrafia per le parole, oro dei pad per quello che si tocca. Il motto rifà «not your keys, not your coins»: il tono è quello di un manifesto, scritto sull'hardware.

- **Prima schermata.** Home e manifesto riempiono il viewport reale (`100dvh`, non un'altezza fissa) e il documento non scrolla. Sulla home: motto, riga sotto, bottone, coordinate e piè. Niente monogramma in home: il motto, una riga sotto («A worldwide community for people who run AI on their own hardware.», `site.lede`) e il bottone. In alto a destra, da 40rem in su, solo le coordinate del segnaposto con il fiducial; sul telefono la barra non c'è. Il motto in Big Shoulders Display 900, maiuscolo, su quattro righe che arrivano tutte alla stessa larghezza. Ogni riga ha la sua dimensione, calcolata in CSS dalla larghezza della riga in em (`lib/motto.ts`), senza JavaScript, e il blocco si riduce per stare nell'altezza libera. Su schermi larghi il bottone sta a destra; su telefono il motto prende tutta la larghezza e il bottone sta in basso. Dopo «COMPUTE,» c'è un po' più di spazio: è la pausa fra le due metà e tiene la virgola lontana dalla riga sotto. Nel piè stanno «Manifesto», «About» e agentisallyouneed.dev.
- **Bottone e splash** (`components/join-splash.tsx`). Nell'HTML il bottone è un link al Telegram. Con JavaScript apre un `<dialog>` modale a tutto schermo con la mappa: Esc o «Close» chiudono, all'apertura il focus va sul segnaposto e alla chiusura torna al bottone. Ctrl/Cmd-clic sul bottone va dritto al Telegram.
- **Segnaposti.** Uno per community di `data/communities.json`, nell'ordine del file; il primo è Local AI Italia, l'unico che pulsa, e la splash apre col focus su di lui. Hover o focus da tastiera mostrano l'etichetta: il tag breve della voce e il nome (per l'Italia quel tag resta solo sull'etichetta, accanto alla bandiera), la bandiera del paese, la città se c'è e il bottone dorato («Join on Telegram», «Join on Discord» o «Visit website», dal link). Il clic apre il link in una scheda nuova. Al tocco il primo tap mostra l'etichetta, il secondo (sul pin o sul bottone dorato) apre il link; un tocco altrove la chiude. L'etichetta va sotto il pin quando sopra non c'è spazio e scivola di lato vicino ai bordi, col filo sempre sul pin. Sotto la mappa restano il link testuale al Telegram e il bottone «Submit your local AI community», che apre il modulo su GitHub.
- **Bandiere** (`components/flag.tsx`). SVG in un riquadro 2:3, mai emoji (Windows non le disegna). L'Italia nei colori ufficiali: verde #009246, bianco #F1F2F1, rosso #CE2B37. Ci sono anche le bandiere semplici d'Europa (strisce e croci nordiche), Svizzera e Giappone; per gli altri paesi l'etichetta mostra il codice ISO in un riquadro della stessa misura. All'apertura dell'etichetta la bandiera si srotola dall'asta in 0,45 s.
- **Manifesto** (`/manifesto`). Una schermata, stesso solder mask, oro, Big Shoulders Display per il titolo e Martian Mono per il testo. Titolo «Not your compute», tre frasi e il motto. Il Markdown è `/manifesto.md`.
- **About** (`/about`). Una schermata. Danilo, poi Stocastic Parrot (https://stocasticparrot.ai/en) e il logo verso https://x.com/ilseccoz. Domenico, poi Domslab (https://domslab.domenicogagliardi.com) e il logo verso https://x.com/dom_gag_96. Il Markdown è `/about.md`.
- **Piè di pagina.** I link alle altre pagine del sito (Home, Manifesto, About, esclusa quella aperta) e «agentisallyouneed.dev» (https://agentisallyouneed.dev), da `site.credits`. Il Markdown resta raggiungibile da `<link rel="alternate">`, dall'header `Link` e da llms.txt.
- **Mappa.** `assets/world-map.svg`, da Natural Earth 1:110m (pubblico dominio), proiezione Equal Earth, senza Antartide, nessuna libreria. Il pin sta sul centroide dell'area dell'Italia continentale, 12,22° E 43,47° N, calcolato dai dati e verificato dentro il poligono. 17 KB gzip, scaricata solo all'apertura della splash o al passaggio sul bottone. Su schermi stretti la mappa si ingrandisce ed è centrata sull'Italia.
- **Font** self-hosted in `assets/fonts`, sottoinsieme latin, 35 KB in tutto: Big Shoulders Display 900 e Martian Mono 400/600, licenza SIL OFL.
- **Movimento** solo nella splash: dissolvenza, zoom della mappa verso l'Italia, pin che cade, anelli che pulsano. Con `prefers-reduced-motion` restano solo i cambi di stato.
- **Accessibilità.** Coppie di testo sopra AA: bianco su verde 8,7:1, verde chiaro su verde 6,2:1, oro su verde 5,9:1, inchiostro su oro 10,4:1. Testo almeno a 16px, aree cliccabili almeno 48px, focus oro visibile.
- **Immagini social.** La card 1200×630 (`/opengraph-image` e `/twitter-image`) è il poster del motto, con Danilo, Domenico e i due siti. Favicon, apple touch icon e icone 192/512 sono il bersaglio dorato sul verde, senza lettere.

Le schermate non sono nel repository.

Per rigenerare la mappa (i GeoJSON non sono nel repository):

```sh
curl -LO https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson
curl -LO https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson
node scripts/build-map.mjs ne_110m_land.geojson ne_110m_admin_0_countries.geojson
```

## Community sulla mappa

Chi vuole comparire apre una segnalazione col modulo «Submit your local AI community» (`.github/ISSUE_TEMPLATE/community.yml`, etichetta `community`): nome, città, paese, link (Telegram, Discord o sito), una riga di descrizione facoltativa e la conferma che è una community di AI in locale. La segnalazione resta aperta finché Danilo non la approva.

Dopo l'approvazione si aggiunge una voce in fondo a `data/communities.json`, a mano:

```json
{
  "name": "Example Local AI",
  "short": "ELA",
  "city": "Turin",
  "country": "IT",
  "lat": 45.07,
  "lon": 7.687,
  "link": "https://t.me/example"
}
```

- `name`, `country` (codice ISO 3166-1 alpha-2, maiuscolo), `lat`, `lon` e `link` (solo `https://`) servono; `short` e `city` no. Senza `city` è una community nazionale.
- Le coordinate sono quelle della città, in gradi decimali, con tre cifre dopo la virgola.
- `npm run build` si ferma con un messaggio chiaro se una voce è sbagliata, se un campo non è previsto o se la prima voce non è più Local AI Italia.
- Se il paese non ha ancora una bandiera in `components/flag.tsx` si vede il codice; per aggiungerla basta una voce in `FLAGS`.
- Poi si chiude la segnalazione con il link al commit.

## Licenza

Codice MIT (`LICENSE`). La mappa viene da Natural Earth, pubblico dominio. I font sono sotto SIL Open Font License 1.1 (`assets/fonts/OFL-*.txt`). I link in `data/communities.json` sono quelli che ogni community ha scelto di rendere pubblici.

## Regole per chi tocca la pagina

1. Tenere un `h1` per pagina, il link al Telegram sulla home, i link nel piè e un `main` con `id="content"`. Home, manifesto e about stanno in `100dvh` senza scroll del documento.
2. Se cambia il testo, cambiarlo in `lib/site.ts` e aggiornare `site.updated`. Da lì escono HTML, Markdown, llms.txt, metadata e JSON-LD. Se cambia il motto, rimisurare le righe in `lib/motto.ts`: la build si ferma se ne manca una.
3. Lo slug Telegram è `Local_AI_Itlia`, com'è pubblicato. Non correggerlo.
4. Niente testo essenziale solo in componenti client o dietro uno script. Niente dati personali oltre ai link già in `lib/site.ts`.
5. Font, script o immagini da un altro dominio vanno aggiunti alla CSP in `next.config.ts`.
6. In `data/communities.json` entrano solo community approvate da una segnalazione su GitHub. Local AI Italia resta la prima voce.
7. La proiezione di `lib/projection.ts` e quella di `scripts/build-map.mjs` hanno le stesse costanti: se cambia una, cambia l'altra (la build controlla che l'Italia cada nello stesso punto).
