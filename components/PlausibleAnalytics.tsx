import Script from "next/script";

export function PlausibleAnalytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain) return null;

  // Plausible's "extensions" script enables outbound-link, file-download,
  // hash-route, and 404 tracking out of the box. Swap for `script.js` if
  // you want the minimal variant.
  return (
    <Script
      defer
      data-domain={domain}
      src="https://plausible.io/js/script.outbound-links.file-downloads.hash.404.js"
      strategy="afterInteractive"
    />
  );
}
