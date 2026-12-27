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

The contact forms open email drafts; the site does not send or store messages. Classic’s heart is a device-local preference, not a public popularity count.

---

## Optional Local AI Key

For local use only, copy `env.example.js` to `env.js` at the repository root (gitignored) and set `window.GROQ_API_KEY` to configure the Classic portfolio’s assistant widget. Do not publish this file.

---

## Contact

- **Email:** [vansharmaweb@gmail.com](mailto:vansharmaweb@gmail.com)
- **LinkedIn:** [linkedin.com/in/vansharmaweb](https://linkedin.com/in/vansharmaweb)
- **GitHub:** [github.com/vansharmaweb](https://github.com/vansharmaweb)
