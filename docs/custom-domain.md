# Serve the portfolio at g3nie.tech

The domain uses Vercel DNS and is attached to the Nailah AI Vercel project. Keep that domain assignment and its DNS records. The Nailah landing page stays at `https://g3nie.tech/nailahai`.

The portfolio builds on GitHub Pages at `https://zakariab0.github.io`. Nailah's `vercel.json` keeps its `/nailahai` routes and assets local, then proxies the portfolio homepage, assets, project and company logos, CV files, robots file, and sitemap to GitHub Pages. Vercel rewrites preserve the browser URL, so the portfolio appears at `https://g3nie.tech` while Nailah remains at its existing path.

The Pages workflow sets `SITE_URL=https://g3nie.tech`, which drives the canonical URL, social metadata, sitemap, and robots file. The GitHub Pages custom-domain setting remains empty because Vercel owns the public domain and proxies the portfolio from the default Pages address.

On release, verify `/` shows the portfolio, `/nailahai` shows Nailah, `/nailahai/privacy` and `/nailahai/assets/logo-mark.png` work, both CV downloads work, and the six project links open.
