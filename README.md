# etairoshvac-v2 — redesign

Astro + Tailwind CSS v4 rebuild of www.etairoshvac.com (WordPress), hosted on Cloudflare Workers (static assets).
Redesign using the same copy as the live site (shared src/data/site.ts). v1 (finnious/etairoshvac-v1) is the faithful rebuild.

## Commands
```
npm install
npm run fetch-assets   # pulls logos, photos and PDFs from the live WP site into /public
python3 scripts/optimize-images.py   # converts new PNG/JPGs to resized WebP + updates references
npm run dev
npm run deploy         # astro build && wrangler deploy
```

## Notes
- All copy lives in `src/data/site.ts` (shared with v2).
- Forms (Service contact, Reserve a part) post to `PUBLIC_FORM_ENDPOINT` — not wired yet.
- `public/_redirects` maps retired WP URLs (old location pages, test pages, PDF paths).
- Privacy policy text is copied as-is; it names "AIR Control Concepts" — confirm with client.
