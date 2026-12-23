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
| `public/skills/` | Tool icons, 256px PNGs |
| `public/projects/` | Project screenshots |
| `public/videos/` | Background videos |

Project screenshots in `public/projects/` are generated placeholder cards.
Swap them for real screenshots when you have ones you are allowed to show.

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

## Credits

The UI is built on [space-portfolio](https://github.com/sanidhyy/space-portfolio)
by Sanidhya Kumar Verma, used under the MIT License. The content, the DevOps
stack and sections, the asset pipeline and the performance work are mine.

## License

MIT - see [LICENSE](./LICENSE).
