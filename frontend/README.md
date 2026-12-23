# Bharat Sanskriti: frontend

The website, built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

Node 22.18 or newer.

## Connect the API

Set `NEXT_PUBLIC_API_BASE_URL` to the address of the backend, without a slash at the end. The older name, `VITE_API_BASE_URL`, is read too. With neither, Vercel builds use the live API and local ones use `http://localhost:5000`.

Heritage sites, festivals and traditions come from the API and are refreshed every 15 minutes. When the API is asleep, down or empty, the pages show a saved copy of the same records, so visitors never see an empty site.

| Command | What it does |
| --- | --- |
| `npm run content` | Rebuilds the saved copy in `src/data` from the seed records in `backend/routes`. It only reads files. |
| `npm run cloth` | Rebuilds `src/app/cloth.css` after a change to a fabric in `src/lib/cloth.ts`. |

## Where things are

- `src/app`: one folder per page, with the same addresses as before
- `src/components`: the map, cards, forms and header
- `src/lib/cloth.ts`: the 36 fabrics, one for each state and union territory
- `src/data`: state pages, map outlines and the saved records
- `public`: photos

## The look

India is a stitched map. Every state has its own cloth, and that cloth follows it everywhere: on the map, along the edge of its cards and around its photos. Type is set in Laila and Mukta, both drawn in India.
