# theokko.ca

The ok kollective site, rebuilt from Framer as a static Astro site for Cloudflare Pages.
English at `/`, French at `/fr/`.

## First run (on your computer)

```bash
npm install
npm run fetch-assets   # downloads all images from Framer's CDN into public/images/
npm run dev            # http://localhost:4321
```

Run `fetch-assets` **before** you unpublish the Framer site. Once the images are in
`public/images/`, the site no longer depends on Framer.

## Where things live

| What | File |
|---|---|
| Phone, email, socials, domain | `src/config.ts` |
| Case studies (EN + FR copy, tags, accent colour, images) | `src/data/projects.ts` |
| Services, client logos, visual archive images | `src/data/site.ts` |
| Nav / CTA / footer strings in both languages | `src/i18n/ui.ts` |
| Page layouts | `src/views/*.astro` |
| MasonryGallery (ported from Framer) | `src/components/MasonryGallery.tsx` |
| Work list with filters + hover preview | `src/components/WorkGrid.tsx` |
| Colours, type scale, shared styles | `src/styles/global.css` |

**Add a project:** drop images in `public/images/work/<slug>/`, add an entry to
`src/data/projects.ts`. Pages for both languages are generated automatically.

## Deploy to Cloudflare Pages

1. Push this folder to a GitHub repo.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick the repo.
3. Framework preset **Astro** · build command `npm run build` · output directory `dist`.
4. After the first deploy: project → **Custom domains → Set up a custom domain** → `theokko.ca`, then add `www.theokko.ca` too.
   - If your DNS is already on Cloudflare, it creates the records for you.
   - If not, either move the domain's nameservers to Cloudflare (recommended, free) or add the CNAME it shows you at your registrar.
5. **Delete the URL-forwarding rule** at your registrar that currently sends theokko.ca → okko.framer.website.
6. Redirect `www` to the bare domain: Cloudflare → your domain → **Rules → Redirect Rules** → "Redirect from WWW to root" template.
7. Google Search Console: add `theokko.ca`, submit `https://theokko.ca/sitemap-index.xml`.

Every push to `main` redeploys automatically.

## Still to do

- [ ] Add your email in `src/config.ts` (the "email" link on /contact appears once it's set).
- [ ] Based Clothing: its Framer page was a 404, so it's listed as "coming soon". Add copy + images in `projects.ts` and set `published: true`.
- [ ] Review the French copy; it's a first-pass translation.
- [ ] Optional: give archive images real alt text in `src/data/site.ts`.
