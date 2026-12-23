# CorcovadoPark.org

Independent, server-rendered Corcovado trip planner. Next.js App Router, TypeScript, local editorial data and owner-supplied stock media. No accounts, public database or runtime Viator API calls are required. Visitor and page-view counts use Vercel Web Analytics after the site is deployed on Vercel.

## Run locally

Node 22.13+ and npm:

```sh
npm ci
npx next dev --port 3002
```

Open `http://localhost:3002`. The first run works without Viator credentials. `npm run lint`, `npm test` and `npm run build` check the project.

## Catalog and routes

- `data/experiences.json`: reviewed Viator IDs, original summaries, actual origin and station, lodging, route-fit evidence and dated USD starting-price sources. Keep unknown fields null; don't infer the station, eligibility, or a bunk from a listing title. Prices are illustrative per-person anchors, not checkout prices. `nightsInPark` is not number of package nights.
- `data/viator-public.json`: reviewed booking links, durations and ratings. The website merges by reviewed product ID; it never replaces editorial descriptions or infers eligibility from API data. The general catalog import does not publish supplier photos.
- `data/san-pedrillo-tours.json` and `data/uvita-tours.json`: the selected listings for those guides, with supplier photo URLs returned by the Viator Partner API.
- `data/catalog-tour-photos.json`: supplier photo URLs for the remaining reviewed listings. `/tours` shows listings with a reviewed booking link and matching API photo. All tour-card variants use these reviewed photos where available, served as responsive WebP through Next’s image optimizer.
- `data/viator-prices.json`: dated Viator starting prices for reviewed tours. These take precedence over editorial price estimates when available. The planner only filters by USD per person.
- `src/lib/guides.ts`: page-specific departure, station, overnight, Caño Island and permit research. The static guide routes and sitemap derive from the same registry. The type can support future accommodation, transport, or itinerary guides without creating thin pages for every combination.
- `/plan` applies departure and time first, then dated budget evidence and editorial priority tags. Unknown price and other-priority options are clearly separate. If that combination has no catalog listing, the planner shows the closest routes and labels whether price, trip length or departure town was relaxed. It does not claim seat, weather, whole-party suitability or permit availability.
- `/compare` compares up to three known experiences. Search URLs are shareable, render on the server, canonicalize to the comparison or planner hub, and carry `noindex` when parameterized. No arbitrary filter URL is listed in the sitemap.
- `/tours` filters the reviewed listings in place and updates a shareable URL. Query variants render on the server with `noindex, follow` and the unfiltered catalog canonical. Sorting applies within each tour category; the budget filter uses USD starting prices per person. The comparison tray stores up to three tour IDs in browser storage and passes them to `/compare`.
- Original stock media is in `media/`; optimized website copies are in `public/images/`. `src/lib/images.ts` maps image keys to local assets and alt text. The `/photo-credits` page and `public/images/credits.txt` document the source. Keep the provider’s license records with the originals and add any required credit there.

## Tour cards and measurement

Grid, horizontal and compact cards use the same server-rendered component. `src/lib/tour-facts.ts` records reviewed listing details, keyed by product code. Verify option-specific inclusions, group size, fitness guidance and cancellation terms before adding them. Ratings are snapshots reported by Viator, not reviews collected by this site.

The booking link uses the exact attributed URL supplied by the Partner API when available. Editorial links without partner attribution are still usable and are recorded separately from affiliate clicks. No runtime Viator credentials or affiliate parameters from browser input are needed.

Filter the host’s function logs for `"kind":"tour_card"` to see impressions (once after at least 25% of a rendered card becomes visible), attributed outbound clicks, unattributed booking clicks and compare clicks. Each event includes the tour ID, pathname, variant, placement and one-based position within its placement. No planner filters, persistent IDs or cookies are sent. Hosting log retention applies; attach a log drain if you need longer-term reporting. Bookings and commissions are reported by Viator, not inferred from clicks.

## Local Viator API import

Set `VIATOR_API_KEY` in the ignored `.env.local` **inside this project** (copy `.env.example` if the local file doesn't exist). You can also set it in your local shell, which takes precedence. Do not set it in Vercel, a public Next env variable, or git.

For a hand-picked batch, save direct Viator product URLs (one per line) in `.viator-cache/tour-urls.txt`. Localized listing URLs and tracking parameters are fine; search pages and shortened links are not listing URLs. The script reads the product codes from the URL paths and only requests each code once.

```sh
node scripts/sync-viator.mjs --urls .viator-cache/tour-urls.txt --codes-only
node scripts/sync-viator.mjs --urls .viator-cache/tour-urls.txt --bulk
```

The first command validates and lists the codes without making requests or needing a key. The second uses Viator's [bulk product lookup](https://docs.viator.com/partner-api/technical/#operation/productsBulk) (Full Access) and saves the selected products to the ignored `.viator-cache/selected-snapshot.json`. With Basic Access, omit `--bulk` to look up selected codes individually using the [single-product endpoint](https://docs.viator.com/partner-api/technical/#operation/products). The snapshot contains images and booking links when returned, plus local review fields such as the listing title, supplier, pricing basis and inclusions. Inactive selections are listed separately. It does not update the public catalog.

To enrich the website, review each selection against its actual route and add or update the corresponding entries in `data/experiences.json`. Run `node scripts/sync-viator.mjs --publish-selection` to replace the website's Viator data with the reviewed selection, without making another API request. This only copies allowlisted display fields for products already in the editorial catalog; the local review notes stay private. Review the diff of `data/viator-public.json` before committing. The next build picks it up.

For a full editorial-catalog refresh, `npm run viator:sync` fetches it to `.viator-cache/snapshot.json`, and `node scripts/sync-viator.mjs --publish` fetches and writes the reviewed display fields to the website data file. Verify attribution, image rights and route consistency. If any product request fails, the previous destination snapshot stays intact.

Run `npm run viator:prices` locally with Full Access to refresh the starting prices of the tours already in both catalog files. It uses `POST /products/bulk` for the pricing unit and `POST /availability/schedules/bulk` for the lowest recommended retail price and currency. `/products/modified-since` is a product-catalog feed, not a pricing endpoint; the site does not mirror the full Viator catalog. A failed refresh leaves the previous price snapshot intact. Prices are stored as dated starting prices in supplier currency, not live checkout quotes or confirmation of space on a given date.

The importer records marketplace ratings without republishing them as our own reviews. Starter links are research URLs, not confirmed account-tracked affiliate links. No account credentials were used for the initial build.

## Deploy later on Vercel

Use `corcovado` as the root directory if deploying from a parent repository, Node 22.x, and the Next.js preset with the normal build command. Do not configure any API key or sync task in Vercel. Only the reviewed public catalog and bundled assets are needed. Connect `corcovadopark.org` when ready, redirect any alias host to the canonical domain, and verify HTTPS, robots, sitemap, social preview and affiliate attribution. Preview deployments disallow crawling in `robots.txt`; production allows it. No DNS or deployment operation is performed by this project.
