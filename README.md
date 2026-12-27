# Vansh Sharma — Portfolio

The main portfolio lives at `/`, with projects at `/work/`, field notes at `/field-notes/`, and the blog at `/blog/`. The Release Room is at `/release-room/`, the original portfolio is at `/classic/`, and earlier concepts are at `/?concepts`.

🌐 **Live Website:** [https://vansharma.is-a.dev](https://vansharma.is-a.dev)  
📄 **Resume:** [Vansh-Sharma.pdf](public/Vansh-Sharma.pdf)

---

## Run Locally

```bash
pnpm install
pnpm dev
```

Open the URL printed by Vite. `pnpm build` makes a non-indexable preview. `pnpm build:production` makes the custom-domain build for GitHub Pages, including its sitemap, canonical URLs, and 404 page.

## Verify before deploying

Run `pnpm install --frozen-lockfile`, `pnpm audit`, and `pnpm verify`. Verification checks both builds and leaves the production artifact in `dist/`. The GitHub Pages workflow uses this same verification command and publishes only after it passes. Keep Make preview builds separate from the custom-domain build.

The contact forms open email drafts; the site does not send or store messages.

## Enable Classic’s shared counters

GitHub Pages still serves the site. Only the live custom domain calls the counter API; preview builds do not write to the database. A visitor is a browser with a stored random ID, not a verified person. Hearts count across browsers, but there is no cross-device sign-in to manage the same heart.

1. In the connected project's SQL Editor, run `supabase/portfolio-counters.sql` once if it has not already been applied. Leave `portfolio_counters` out of the Data API's exposed schemas.
2. Run `supabase/enable-classic-counters.sql` once. It exposes one function to the anonymous Data API role, without granting table access or creating a database login. Do not disable the Vault's RLS or change its policies. The browser uses the existing public anon key, not a service-role or secret key.
3. Publish the portfolio build to GitHub Pages. Verify on the live site: reload in the same browser (no extra visit), open a second browser (one extra visit), and toggle a heart on and off. If the endpoint is unavailable, Classic shows an error instead of counting locally. These are approximate public counters, not bot-resistant analytics.

---

## Optional Local AI Key

For local use only, copy `env.example.js` to `env.js` at the repository root (gitignored) and set `window.GROQ_API_KEY` to configure the Classic portfolio’s assistant widget. Do not publish this file.

---

## Contact

- **Email:** [vansharmaweb@gmail.com](mailto:vansharmaweb@gmail.com)
- **LinkedIn:** [linkedin.com/in/vansharmaweb](https://linkedin.com/in/vansharmaweb)
- **GitHub:** [github.com/vansharmaweb](https://github.com/vansharmaweb)
