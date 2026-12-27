/** The public address, without a trailing slash. Used for link previews and search engines. */
function getSiteUrl() {
  // Netlify sets these at build time. Previews use their own address, so their links work too.
  const netlifyUrl =
    process.env.CONTEXT === "production" ? process.env.URL : process.env.DEPLOY_PRIME_URL;

  const url = process.env.NEXT_PUBLIC_SITE_URL || netlifyUrl || "http://localhost:3000";
  return url.replace(/\/+$/, "");
}

export const siteUrl = getSiteUrl();
