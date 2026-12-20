// Pages supplies SITE_URL at build time so metadata follows the live host.
export const siteUrl = (process.env.SITE_URL || "https://g3nie.tech").replace(/\/+$/, "");
