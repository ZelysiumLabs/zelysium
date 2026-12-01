# Website deployment

The website is a static Next.js export. Its canonical origin is `https://zelysium.xyz`. The repository and X links default to the official ZelysiumLabs accounts.

```bash
npm ci
npm run verify
```

Publish the resulting `out/` directory to a static host with directory-index routing. `next start` does not serve this export; use `npm run preview` to inspect it locally. Set optional `NEXT_PUBLIC_*` URLs before building. They are public build-time settings, never credentials. Leave the wallet URL empty until a verified release.

## GitHub Pages

The live domain uses GitHub Pages. Deploy `out/` with a Pages artifact workflow or copy it to the configured publication branch. For branch publication, include `.nojekyll` so the `_next` directory is served and a `CNAME` file containing `zelysium.xyz`. Retain the current DNS and HTTPS configuration when updating content. The included Checks workflow validates this repository and does not change production automatically.

## Release checks

- Inspect the homepage, builder page, documentation and status page at desktop and mobile widths.
- Open the mobile menu and exercise the privacy explanation controls.
- Follow the official GitHub and X links from the deployed page.
- Check HTTP status, TLS, asset loading, canonical URLs and the 404 page.
- Confirm the published commit matches the intended source revision.

This public checkout contains the website assets and already-published article. It does not contain campaign drafts, film masters, source ZIPs, operator credentials or private hosting manifests. Do not add those to a deployment.

Use HTTPS. Hosts supporting response headers should set `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer` and a frame-ancestor policy. GitHub Pages does not provide arbitrary response-header configuration. No analytics or wallet connection is included.
