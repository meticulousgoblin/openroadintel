# Open Road Intel

**Go further. Know more.** A responsive road-trip planner landing site, designed for GitHub + Cloudflare Pages. Built with plain HTML, CSS, JavaScript, and an optional Cloudflare Pages Function for Workers AI. No framework, build dependencies, login, or database.

## Included

- `public/index.html` — landing page and trip planner
- `public/styles.css` — responsive brand styling
- `public/app.js` — frontend, printable/exportable route briefs, offline starter mode
- `public/favicon.svg`, `public/robots.txt`, `public/_headers` — supporting files
- `functions/api/plan.js` — optional Cloudflare Pages AI endpoint

## GitHub → Cloudflare Pages setup

1. Extract this ZIP locally. Create a GitHub repository, e.g. `open-road-intel`.
2. **Upload the contents** of this extracted project folder to the root of the repo: `public/`, `functions/`, `README.md` etc. Do not upload just the ZIP archive.
3. In Cloudflare, go to **Workers & Pages**, create or select a **Pages** project, and connect the GitHub repository.
4. Use **Framework preset: None**, **build command: `exit 0`**, **build output directory: `public`**, **root directory: repository root**. Deploy.
5. The site works immediately in **Starter Mode**, even before AI setup. It provides a generic day-by-day outline, not real-world recommendations.
6. For AI-generated route suggestions, open the Pages project configuration and add a **Workers AI binding** with variable name exactly `AI` (production and preview, if desired). **Redeploy** after adding the binding. The `/api/plan` function will use Cloudflare's `@cf/meta/llama-3.1-8b-instruct` model.
7. Optional: add `openroadintel.com` as your custom domain in the Pages project and follow Cloudflare's DNS prompts.

IMPORTANT: Workers AI may have plan restrictions, quotas, or usage charges; check current Cloudflare billing before enabling. This demo includes basic input validation but not production-grade bot mitigation/rate limiting. Add Cloudflare rate limiting/Turnstile and budget controls before marketing or scaling it to keep abuse costs under control. No user data is stored by this source code; when AI is enabled, entered trip preferences are sent to Cloudflare's AI service. Do not submit sensitive personal information.

## Local preview

For the *static frontend*, serve the `public` folder with any local HTTP server, for example:

```bash
python3 -m http.server 8000 --directory public
```

Visit http://localhost:8000. The example outline mode works without a network backend.
For the Pages Function locally (requires network access for AI), install/use Wrangler and run `npx wrangler pages dev public --ai AI`. See current Cloudflare docs for authentication and Workers AI binding behavior.

## Customize

- Text, navigation, and forms: `public/index.html`
- Colors, layout, mobile behavior: `public/styles.css`
- Interests and offline outline: `public/app.js`
- AI prompting and model: `functions/api/plan.js`
- Replace `hello@openroadintel.com` with an inbox you own before publishing.

## Limitations / roadmap

This is a **deployable MVP**, not a booking engine or verified maps/navigation product. AI outputs may hallucinate stops and cannot verify current opening hours, road closures or traffic. No accounts, saved-trip database, routing API, live maps, payment system, or subscriptions included. Possible next steps: geocoded waypoints, real map/routes API, saved itineraries in D1, and premium export features.

## References

- Cloudflare Pages Git integration: https://developers.cloudflare.com/pages/get-started/git-integration/
- Static deployment: https://developers.cloudflare.com/pages/framework-guides/deploy-anything/
- Workers AI binding: https://developers.cloudflare.com/workers-ai/configuration/bindings/
- Pages Functions: https://developers.cloudflare.com/pages/functions/
