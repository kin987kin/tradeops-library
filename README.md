# MyPropFirmNote

Public Next.js site for curated MT5 bots, research, and utilities — branded to match [@mypropfirmnote](https://www.instagram.com/mypropfirmnote/). Content is edited in **Sanity Studio** and rendered here.

**Live:** https://mypropfirmnote.vercel.app

```
Website/
├── tradeops-library/   # this repo — Next.js website
└── trade-library/      # Sanity Studio (sibling folder, not in this git repo)
```

| App | URL (local) | Purpose |
|-----|-------------|---------|
| Website | http://localhost:3000 | Public library site |
| Studio | http://127.0.0.1:3333 | Edit content, images, downloads |

## Website (this folder)

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Sanity connection is in `.env.local`:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=mi2z88oe
NEXT_PUBLIC_SANITY_DATASET=tradelibrary
```

Optional: set `BUTTONDOWN_API_KEY` in `.env.local` for newsletter signup.

## Sanity Studio (sibling folder)

```bash
cd ../trade-library
npm install
npm run dev
```

Open http://127.0.0.1:3333.

## Routes

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, library index, category sections |
| `/bots`, `/research`, `/utilities` | Category listing pages |
| `/downloads` | All resources with downloads |
| `/resource-library/[slug]` | Resource detail page |

## Sanity project

- **Project ID:** `mi2z88oe`
- **Dataset:** `tradelibrary`
- **GitHub:** https://github.com/kin987kin/tradeops-library
