# Huzaifa Abid - DevOps & Cloud Engineer

My portfolio. I deploy applications to the cloud, cut what they cost to run,
and keep them up.

Client deployments are private, so there is no public demo link.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion ·
three.js via React Three Fiber

## Running it

```bash
pnpm install
pnpm dev     # http://localhost:3000
```

For anything resembling real-world speed, use a production build - `next dev`
compiles on demand and ships no optimisation:

```bash
pnpm build
pnpm start   # http://localhost:3001
```

Requires Node 22 or newer. (`camera-controls` declares `>=22`; it will install
and run on Node 20 but that combination is unsupported.)

## Where the content lives

| File | What it holds |
| --- | --- |
| `config/index.ts` | Page title, description, keywords, Open Graph tags |
| `constants/index.ts` | Skill groups, projects, socials, nav and footer links |
| `assets/skills/` | Tool icon **sources**, 256px PNGs |
| `assets/projects/` | Project screenshot **sources** |
| `public/skills/`, `public/projects/` | Generated. Do not edit by hand |
| `public/videos/` | Background videos |

Edit images in `assets/`, never in `public/`. `public/skills` and
`public/projects` are wiped and rebuilt by:

```bash
python3 scripts/hash-icons.py
```

which content-hashes every file and regenerates `lib/skill-icons.ts`. The
hash in the filename is what stops a browser, or Next's own image cache,
serving yesterday's picture after you replace one. Sources live outside
`public/` so they are not deployed, but they are tracked, because without
them the script cannot run on a fresh clone.

The ZariKhata screenshots are redacted: the shop owner's name, a supplier's
name and that supplier's phone number are blurred in `assets/projects/zari-*`.
They are a real client's records and this site is public. If you ever replace
those files, redact them again before running the script.

## Performance notes

A few things worth preserving if you change this code:

- **Background videos are lazy** (`components/sub/lazy-video.tsx`). They are
  not rendered until their section is in view. Note that `preload="false"` is
  **not** a valid HTML value - the attribute takes `none`/`metadata`/`auto`,
  and anything else is treated as `auto`, which is how background videos end
  up downloading during first paint.
- **The star field pauses in a hidden tab.** Without that it renders at 60fps
  forever in a background tab.
- **Icons are capped at 256px** and images are served as AVIF/WebP via
  `next.config.js`. Source art that is larger than it renders is the single
  easiest way to make this page slow again.
- Originals of every asset I re-encoded are in `.asset-backups/`, which sits
  outside `public/` on purpose - anything inside `public/` gets deployed.

## Contact form

The form posts to `app/api/contact/route.ts`. **With no mail credentials set
it still works**: the route answers 501 and the form opens the visitor's own
mail client with every field already filled in. Nothing anyone typed is lost.

To have messages arrive in the inbox directly instead:

1. Sign up at [resend.com](https://resend.com) (free tier is 3,000 a month).
2. Verify a domain you own. Without one you can only send to yourself, using
   their shared `onboarding@resend.dev` sender, which is fine for testing.
3. Create an API key.
4. Set these three in the host's environment (not in the repo):

   ```
   RESEND_API_KEY=re_xxxxxxxx
   CONTACT_FROM="Portfolio <hello@yourdomain.com>"
   CONTACT_TO=huzaifaabid0156@gmail.com
   ```

5. Redeploy. Environment variables are read at request time, but the host
   will not apply new ones to a running deployment.

`.env.example` has the same list. The route validates every field, caps their
length, carries a honeypot, sets `reply-to` so answering in the mail client
reaches the sender, and rate limits to five per IP per fifteen minutes.

Real delivery has not been exercised, because that needs a key I do not have.
Everything either side of the Resend call has: validation, the honeypot, the
rate limit, the 501 fallback, and the browser handling of success, server
error and network failure.

## Deploying

The site needs a Node host, not a static one - the contact route runs on the
server. Vercel's free tier fits and needs no configuration.

```bash
# 1. Create an empty repo at github.com/Huzaifa4ever (no README, no licence,
#    or the first push will conflict), then:
git remote add origin git@github.com:Huzaifa4ever/<repo-name>.git
git push -u origin main
```

2. At [vercel.com/new](https://vercel.com/new), import the repo. Vercel
   detects Next.js; take every default.
3. Environment variables, all optional:

   | Name | When you need it |
   | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | Only to pin a different canonical origin, such as a custom domain. Without it the site falls back to Vercel's own `VERCEL_PROJECT_PRODUCTION_URL`, so Open Graph images and the sitemap already resolve against `https://huzaifaabid.vercel.app`. |
   | `RESEND_API_KEY` | Live email. Without it the contact form opens the visitor's mail client instead. |
   | `CONTACT_FROM` | With the above. |

4. Deploy. Afterwards, paste the URL into
   [opengraph.xyz](https://www.opengraph.xyz) to confirm the share card
   renders.

### Moving to a custom domain later

Add it in Vercel under Settings > Domains, then set `NEXT_PUBLIC_SITE_URL`
to it and redeploy, so the sitemap and the share card point at the new origin
rather than the vercel.app one.

Netlify also works but needs `@netlify/plugin-nextjs`. GitHub Pages and any
other static host will **not** work: they cannot run the contact route.

## Tested

Swept at 1920, 1440, 1280, 1024, 820, 768, 430, 375 and 320 px. At every
width: no horizontal overflow, no clipped text, no interactive element under
36px, every section present, and no console errors. On mobile the menu opens
and closes on a pick, the project slider advances without the card resizing,
and the lifecycle diagram pans sideways rather than shrinking its labels.

Initial transfer is about 172KB with DOMContentLoaded around 190ms locally.

## Credits

The UI is built on [space-portfolio](https://github.com/sanidhyy/space-portfolio)
by Sanidhya Kumar Verma, used under the MIT License. The content, the DevOps
stack and sections, the asset pipeline and the performance work are mine.

## License

MIT - see [LICENSE](./LICENSE).
